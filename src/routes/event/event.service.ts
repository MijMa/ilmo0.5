import { mails } from "../../email/mails.js";
import { transporter } from "../../email/transporters.js";
import { prisma } from "../../lib/initprisma.js"
import { EventBase, EventBaseTypes, EventCreate,
   EventCreateTypes, EventUpdate, EventUpdateTypes,
   EventPublic, EventPublicTypes } from "../../validation/event.schema.js";
import { FormBase, FormBaseTypes, FormCreate, FormCreateTypes } from "../../validation/form.schema.js";


export const createEventWithForm = async (eventData: EventCreateTypes, formData: FormCreateTypes) => {
  return prisma.event.create({
    data: {
      ...eventData,
      forms: { create: [formData] },
    },
    include: { forms: true },
  });
}

export const updateEvent = async (event: EventUpdateTypes) => {
  const { id, ...eventRest } = event;
  return prisma.event.update({
    where: { id },
    data: eventRest, // only provided fields will be updated
  });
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

const monthsFrom = (base: Date, months: number) => {
  const d = new Date(base);
  d.setMonth(d.getMonth() + months);
  return d;
};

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