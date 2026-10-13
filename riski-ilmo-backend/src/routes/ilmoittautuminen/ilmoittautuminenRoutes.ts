import { FastifyInstance } from "fastify";
import { ParticipantCreate } from "../../validation/participant.schema.js";
import { paramsSchema } from "../../validation/params.schema.js";
import { getFormsParticipantCount, getParticipantNamesByFormId } from "./../participant/participant.service.js";
import { getFormsMaxParticipants } from "../participant/participant.service.js";
import { getFormById } from "../form/form.service.js";
import { signupParticipant } from "./ilmoittautuminen.service.js";

//keeping custom error handlers here is cool since users will see them, helps not to expose architecture
export const ilmoittautuminenRoutes = async (fastify: FastifyInstance) => {

  //Get a singular form, used by user event signup (part of frontend's useFetchEventData hook)
  fastify.get('/ilmoittautuminen/form/:id', async (request) => {
    const { id } = paramsSchema.parse(request.params);
    return await getFormById(id);
  });

  //Creating a new participant and linking them to a form, eg. signup
  fastify.post('/form/:id/signup', async (request, reply) => {
    const { id } = paramsSchema.parse(request.params);
    const data = ParticipantCreate.parse(request.body);

    const participant = await signupParticipant(id, data);
    return reply.status(201).send(participant);
  });

  //Get participant names that have signed up to a specific form
  fastify.get('/form/:id/participants/names', async (request, reply) => {
    const { id } = request.params as { id: string };
    return await getParticipantNamesByFormId(id);
  });

  //Get the amount of users signed up on a form, used for closing a form
  // and displaying participant count for public users
  fastify.get('/form/:id/participants/count', async (request, reply): Promise<(number | null)[]> => {
    const { id } = request.params as { id: string };
    const maxparticipants = await getFormsMaxParticipants(id);
    const currparticipantCount = await getFormsParticipantCount(id);
    return [currparticipantCount, maxparticipants];
  })

}