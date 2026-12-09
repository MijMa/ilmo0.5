import { mails } from "../../email/mails.js";
import { transporter } from "../../email/transporters.js";
import { prisma } from "../../lib/initprisma.js"
import { EventBase, EventBaseTypes, EventCreate,
   EventCreateTypes, EventUpdate, EventUpdateTypes,
   EventPublic, EventPublicTypes } from "../../validation/event.schema.js";
import { FormBase, FormBaseTypes, FormCreate, FormCreateTypes } from "../../validation/form.schema.js";
import { monthsFrom } from "../../util/dateFunctions.js";
import { getParticipantsBetweenLimits } from "../participant/participant.service.js";


export const createEventWithForm = async (eventData: EventCreateTypes, formData: FormCreateTypes) => {
  return prisma.event.create({
    data: {
      ...eventData,
      forms: { create: [formData] },
    },
    include: { forms: true },
  });
}

// Update the event and mail the participants whose quota/reserve status the new max changed
export const updateEvent = async (event: EventUpdateTypes) => {
  const { id, ...eventRest } = event;

  const { updated, movedIn, movedToReserve } = await prisma.$transaction(
    async (transactioner) => {
      // Get previous event, Throws P2025 like update() does when the id doesn't exist
      const previous = await transactioner.event.findUniqueOrThrow({
        where: { id },
        select: { maxParticipants: true, forms: { select: { id: true } } },
      });
      const updated = await transactioner.event.update({
        where: { id },
        data: eventRest, // only provided fields will be updated
      });

      const oldMax = previous.maxParticipants;
      const newMax = updated.maxParticipants;
      // Removing the limit or raising it moves people in, lowering it moves them to reserve
      const raised = newMax === null || (oldMax !== null && newMax > oldMax);

      const changed = [];
      // Every form keeps its own order 1…N, so the limit is checked per form
      for (const form of previous.forms) {
        changed.push(...await getParticipantsBetweenLimits(transactioner, form.id, oldMax, newMax));
      }

      return {
        updated,
        movedIn: raised ? changed : [],
        movedToReserve: raised ? [] : changed,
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