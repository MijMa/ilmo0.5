import { mails } from "../../email/mails.js";
import { transporter } from "../../email/transporters.js";
import { prisma } from "../../lib/initprisma.js"
import { EventBase, EventBaseTypes, EventCreate,
   EventCreateTypes, EventUpdate, EventUpdateTypes,
   EventPublic, EventPublicTypes } from "../../validation/event.schema.js";
import { FormBase, FormBaseTypes, FormCreate, FormCreateTypes } from "../../validation/form.schema.js";
import { monthsFrom } from "../../util/dateFunctions.js";
import { getParticipantsBetweenLimits } from "../participant/participant.service.js";


// Reserve spots are half of max participants, rounded up (max 5 -> 3 reserves).
// null means no reserve list; an event without a max has none either.
const reserveLimit = (maxParticipants: number | null, reservesOn: boolean) => {
  return reservesOn && maxParticipants !== null ? Math.ceil(maxParticipants / 2) : null;
}

export const createEventWithForm = async (eventData: EventCreateTypes, formData: FormCreateTypes) => {
  const reservesOn = eventData.maxReserveParticipants != null;
  return prisma.event.create({
    data: {
      ...eventData,
      maxReserveParticipants: reserveLimit(eventData.maxParticipants, reservesOn),
      forms: { create: [formData] },
    },
    include: { forms: true },
  });
}

// Update the event and mail the participants whose quota/reserve status the new max changed.
// Lowering the max also removes everyone who no longer fits in the smaller reserve list.
export const updateEvent = async (event: EventUpdateTypes) => {
  const { id, ...eventRest } = event;

  const { updated, movedIn, movedToReserve, removed } = await prisma.$transaction(
    async (transactioner) => {
      // Get previous event, Throws P2025 like update() does when the id doesn't exist
      const previous = await transactioner.event.findUniqueOrThrow({
        where: { id },
        select: {
          maxParticipants: true,
          maxReserveParticipants: true,
          forms: { select: { id: true } },
        },
      });
      // An omitted maxReserveParticipants keeps reserves as they were; null switches them off
      const reservesOn = eventRest.maxReserveParticipants === undefined
        ? previous.maxReserveParticipants !== null
        : eventRest.maxReserveParticipants !== null;
      const updated = await transactioner.event.update({
        where: { id },
        data: {
          ...eventRest, // only provided fields will be updated
          // A new max resizes the reserve list along with it
          maxReserveParticipants: reserveLimit(eventRest.maxParticipants, reservesOn),
        },
      });

      const oldMax = previous.maxParticipants;
      const newMax = updated.maxParticipants;
      // Removing the limit or raising it moves people in, lowering it moves them to reserve
      const raised = newMax === null || (oldMax !== null && newMax > oldMax);
      const lowered = newMax !== null && (oldMax === null || newMax < oldMax);

      const changed = [];
      const removed = [];
      // Every form keeps its own order 1…N, so the limit is checked per form
      for (const form of previous.forms) {
        changed.push(...await getParticipantsBetweenLimits(transactioner, form.id, oldMax, newMax));

        // Everyone past the new limit is removed; the queue stays 1…N as only the tail goes.
        // With reserves on, the (already resized) reserve list is kept after the max.
        if (lowered) {
          const lastKept = newMax + (updated.maxReserveParticipants ?? 0);
          removed.push(
            ...await getParticipantsBetweenLimits(transactioner, form.id, lastKept, null)
          );
          await transactioner.participant.deleteMany({
            where: { formId: form.id, order: { gt: lastKept } },
          });
        }
      }

      const removedIds = new Set(removed.map((p) => p.id));
      return {
        updated,
        removed,
        movedIn: raised ? changed : [],
        // Removed participants get the cancellation mail instead
        movedToReserve: raised ? [] : changed.filter((p) => !removedIds.has(p.id)),
      };
    },
    { isolationLevel: 'Serializable' } // same as sign-up, so its full check sees the new max
  );

  // Send mails only after the transaction has committed
  await Promise.all([
    ...movedIn.map((p) =>
      transporter.sendMail(mails.movedFromReserve(p.name, p.userEmail, updated))
    ),
    ...movedToReserve.map((p) =>
      transporter.sendMail(mails.movedToReserve(p.name, p.userEmail, updated))
    ),
    ...removed.map((p) =>
      transporter.sendMail(mails.signUpCancelledMaxLowered(p.name, p.userEmail, updated))
    ),
  ]);
  return updated;
}

export const deleteEvent = async (id: string) => {
  const participants = await prisma.participant.findMany({
    where: { form: { eventId: id } },
    select: { name: true, userEmail: true },
  });
  const event = await prisma.event.delete({ where: { id } });
  for (const participant of participants) {
    await transporter.sendMail(
      mails.signedUpFormDeleted(participant.name, participant.userEmail, event
    ));
  }
  return { success: true, deletedID: event.id };
};

//For fetching a event associated with a formid and stripping 
export const getEventByFormId = async (id: string) => {
  const form = await prisma.form.findUnique({
    where: { id: id },
  });
  if (!form || !form.eventId) {
    throw new Error("Form not found or missing eventId");
  }
  const event = await prisma.event.findUnique({
    where: { id: form.eventId },
  });
  return event;
}

export const getEventsByUserId = async (id: string) => {
  const usersEvents = await prisma.event.findMany({
    where: {
      owner: id,
    },
    include: {
        forms: {
            include: {
                participants: true
            }
        }
    },
    orderBy: { startDate: "desc" },
  });
  return usersEvents;
}

export async function listEventsForUser(userId: string, now = new Date()) {
  const past = monthsFrom(now, -3);
  const future = monthsFrom(now, 3);
  const eventInclude = { forms: { include: { participants: true } } } as const;

  const [newEvents, upcomingEvents, pastEvents] = await Promise.all([
    prisma.event.findMany({
      where: { owner: userId, createdAt: { gte: past } },
      include: eventInclude,
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.event.findMany({
      where: { owner: userId, startDate: { gte: now, lte: future } },
      include: eventInclude,
      orderBy: { startDate: "asc" },
      take: 5,
    }),
    prisma.event.findMany({
      where: { owner: userId, endDate: { gte: past, lte: now } },
      include: eventInclude,
      orderBy: { startDate: "desc" },
      take: 5,
    }),
  ]);

  return { newEvents, upcomingEvents, pastEvents };
}

// Fields the public front page may see: no owner, timestamps, form fields or participants.
// Only the form ids are sent, for the sign-up link and the participant count endpoint.
const publicEventSelect = {
  id: true, name: true, description: true, place: true,
  startDate: true, endDate: true, signupStarts: true, signupEnds: true,
  maxParticipants: true, maxReserveParticipants: true,
  price: true, bannerImgURL: true, hideParticipantNames: true,
  forms: { select: { id: true } },
} as const;

// Lists for the public front page, at most 10 each. Events without a form are left out.
// Null sign-up dates: no signupStarts = open since creation, no signupEnds = open until startDate.
export async function listPublicEvents(now = new Date()) {
  const [openEvents, openingSoonEvents] = await Promise.all([
    //Sign-up open right now, the event happening soonest first
    prisma.event.findMany({
      where: {
        forms: { some: {} },
        AND: [
          { OR: [{ signupStarts: null }, { signupStarts: { lte: now } }] },
          { OR: [{ signupEnds: { gte: now } }, { signupEnds: null, startDate: { gte: now } }] },
        ],
      },
      select: publicEventSelect,
      orderBy: { startDate: "asc" },
      take: 10,
    }),
    //Sign-up opens later, the soonest opening first
    prisma.event.findMany({
      where: { forms: { some: {} }, signupStarts: { gt: now } },
      select: publicEventSelect,
      orderBy: { signupStarts: "asc" },
      take: 10,
    }),
  ]);

  //Prisma returns price as a Decimal, the client gets a plain number like in GET /event/:id
  const withNumberPrice = <T extends { price: { toNumber(): number } | null }>(event: T) =>
    ({ ...event, price: event.price ? event.price.toNumber() : null });

  return {
    openEvents: openEvents.map(withNumberPrice),
    openingSoonEvents: openingSoonEvents.map(withNumberPrice),
  };
}
