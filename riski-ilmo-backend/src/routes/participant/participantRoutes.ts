import { FastifyInstance, FastifyRequest } from "fastify";
import { ParticipantUpdateMany, ParticipantEnroll } from "../../validation/participant.schema.js";
import { verifySession } from "supertokens-node/recipe/session/framework/fastify";
import { deleteParticipant, setParticipantAttendance, updateManyParticipants } from "./participant.service.js";


export const participantCrudRoutes = async (fastify: FastifyInstance) => {

  // Updating many participants at once, per provided list 
  fastify.put('/participants/updatemany', { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
    const participants = ParticipantUpdateMany.parse(request.body);
    return updateManyParticipants(participants);
  });

  // Setting a single participant to attended or not attended
  fastify.put('/participants/attend/:id', { preHandler: verifySession<FastifyRequest>() }, async (request) => {
    const { id } = request.params as { id: string };
    const { hasAttended } = ParticipantEnroll.parse(request.body);

    const participant = await setParticipantAttendance(id, hasAttended);
    return participant;
  });

  // Delete a participant from form's participants 
  fastify.delete('/participants/delete/:id', { preHandler: verifySession<FastifyRequest>() }, async (request) => {
    const { id } = request.params as { id: string };
    const { deleted, participants } = await deleteParticipant(id);
    return { success: true, deletedID: deleted.id, participants };
  });

}