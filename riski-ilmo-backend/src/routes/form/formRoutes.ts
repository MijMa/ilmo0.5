import { FastifyInstance, FastifyRequest } from "fastify";
import { FormUpdate } from "../../validation/form.schema.js";
import { verifySession } from "supertokens-node/recipe/session/framework/fastify";
import { updateForm } from "./form.service.js";
import { getParticipantsByFormId } from "../participant/participant.service.js";


export const formCrudRoutes = async (fastify: FastifyInstance) => {
  
  //Update a singular form
  fastify.put('/form/update', { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {

    const parseResult = FormUpdate.parse(request.body);
    const updatedForm = await updateForm(parseResult);
    return updatedForm;
  });

  //By form Id, Get full participant data of all associated participants
  fastify.get('/form/:id/participants/data', { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
    const { id } = request.params as { id: string };
    const participants = await getParticipantsByFormId(id);

    //Checking for empty array return, findmany always returns a list
    if (!participants || participants.length === 0) {
      return reply.status(404).send({ error: 'Participant data not found' });
    } else {
      return participants;
    }
  })

}