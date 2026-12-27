import { FastifyInstance, FastifyRequest } from "fastify";
import { EventBase, EventBaseTypes, EventCreate,
   EventUpdate, EventPublicTypes } from "../../validation/event.schema.js";
import { FormCreate } from "../../validation/form.schema.js";
import { Prisma } from '../../generated/prisma/client.js';
import { verifySession } from "supertokens-node/recipe/session/framework/fastify";
import { SessionRequest } from "supertokens-node/framework/fastify";
import { createEventWithForm, listEventsForUser, getEventByFormId, updateEvent, deleteEvent,
  getEventsByUserId, listPublicEvents } from "./event.service.js";

//Type definition for the body payload of create event(and form) route
interface createTypes {
  Body: {
    event: Prisma.EventCreateInput,
    form: Prisma.FormCreateInput
  }
}

export const eventCrudRoutes = async (fastify: FastifyInstance) => {

  //Creates an event with its associated form
  fastify.post<createTypes>("/create", { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
    const event = EventCreate.safeParse(request.body.event);
    const form = FormCreate.safeParse(request.body.form);
    if (!event.success || !form.success) {
      return reply.status(400).send({
        error: [...(event.error?.issues ?? []), ...(form.error?.issues ?? [])],
      });
    }

    const newEventnForm = await createEventWithForm(event.data, form.data);
    return reply.status(201).send(newEventnForm);
  });

  //Update an existing event
  fastify.put<{ Body: EventBaseTypes }>("/update", { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
    const parseResult = EventUpdate.parse(request.body);
    const updatedEvent = await updateEvent(parseResult);
    return reply.status(200).send(updatedEvent);
  });

  //Delete a event, note that associated form and participants are deleted
  fastify.delete("/delete/:id", { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
    const { id } = request.params as { id: string };

    try {
      deleteEvent(id);      
    } catch (error: any) {
      // Prisma throws if the record doesn't exist, this is cool custom error handling for prisma
      //  Instead of giving the user a prisma error, 
      //    we can give them a much better error format and maybe show it
      if (error.code === "P2025") {
        console.log(error)
        reply.status(404).send({ error: "Event not found" });
        return;
      }
    }
  });

  //Public front page lists: sign-up open now, and opening soon. No session needed,
  //so the service selects only public fields and form ids (no participants)
  fastify.get("/public-events", async () => {
    return await listPublicEvents();
  });

  //Get an event by formid, strip it to just base data and give to user
  //Used in ilmoittautuminen page for using descriptions and such
  fastify.get("/:id", async (request, reply) => {
    const { id } = request.params as { id: string };
    const event = await getEventByFormId(id);
    if (event !== null) {
      //forms does not need to be deconstructed, since related tables are seen as undefined by default
      const {owner, createdAt, updatedAt, price, ...eventRest} = event;
      const strippedEvent: EventPublicTypes = {price: price ? price.toNumber() : null, ...eventRest};
      return strippedEvent;
    }
  });

  //Get user's event lists - to be impl fully, does not currently pick by user
  fastify.get("/events", { preHandler: verifySession<FastifyRequest>() }, async (req, reply) => {
    const session = (req as SessionRequest).session;
    if (session) { //Fastify should send an error if no session(supertokensfastify)
      const userId = session.getUserId();
      const eventListsObj = await listEventsForUser(userId);
      return eventListsObj;
    }
  });

  //Get all events by user - to be impl fully
  fastify.get('/users-events', { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
    const session = (request as SessionRequest).session;
    if (session) {
      const userId = session.getUserId();
      //Prisma findMany returns all instances when 'where' is not provided
      const allEvents = await getEventsByUserId(userId);
      return reply.send(allEvents);
    }
  });
}
