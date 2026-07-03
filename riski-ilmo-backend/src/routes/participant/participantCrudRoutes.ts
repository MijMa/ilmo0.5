import { FastifyInstance } from "fastify";
import { ParticipantBase, ParticipantTypes, ParticipantCreate, 
  ParticipantCreateTypes, 
  ParticipantUpdateMany, ParticipantUpdateManyTypes,
  ParticipantEnroll, ParticipantEnrollTypes
} from "../../validation/participant.schema.js";

import { prisma } from "../../lib/initprisma.js"
import { verifySession } from "supertokens-node/recipe/session/framework/fastify";


export const participantCrudRoutes = async (fastify: FastifyInstance) => {


  // Updating many participants at once, per provided list 
  fastify.put('/participants/updatemany', { preHandler: verifySession() }, async (request, reply) => {

    const parseResult = ParticipantUpdateMany.safeParse(request.body);
    // const { id } = paramsSchema.parse(request.params);
    
    if (!parseResult.success) {
      return reply.status(400).send({ 
        error: "Invalid participant update data", 
        details: parseResult.error.issues 
      });
    }

    const participants: ParticipantUpdateManyTypes = parseResult.data;

    try {
      const updates = await Promise.all(
        participants.map((participant) => {
          return prisma.participant.update({
            where: { id: participant.id },
            data: participant
          })
        })
      );
      reply.send(updates);
    } catch (err) {
      console.error(err);
      reply.status(500).send({ 
        error: 'Failed to update participants',
        err
      });
    }
  });

  
  // Setting a single participant to attended or not attended
  fastify.put('/participants/attend/:id', { preHandler: verifySession() }, async (request, reply) => {

    const { id } = request.params as { id: string };
    const parseResult = ParticipantEnroll.safeParse(request.body);

    if (!parseResult.success) {
      return reply.status(400).send({error: parseResult.error.issues});
    }

    try {
      const participantData = await prisma.participant.update({
        where: { id: id },
        data: {hasAttended: parseResult.data.hasAttended}
      });
      return { success: true, participant: participantData }; //(same as sending a request back. (Fastify))
      
    } catch (error: any) {
      // Prisma throws if the record doesn't exist
      if (error.code === "P2025") {
        console.log(error)
        reply.status(404).send({ error: "Participant not found" });
        return;
      }
      console.error(error);
      reply.status(500).send({ error: error });
    }
  });


  // Delete a participant from form participants 
  fastify.delete('/participants/delete/:id', { preHandler: verifySession() }, async (request, reply) => {

    const { id } = request.params as { id: string };
    let rest: ParticipantTypes[];

    try {
      const deleted = await prisma.participant.delete({
        where: { id: id }
      });
      if (deleted) { //get the rest of the participants after deletion using deleted obj's form id
        //might break if architecture changes to multi form model
        const prismaRest = await prisma.participant.findMany({
          where: { formId: deleted.id } //coulda just gotten the form and its participants[] obj
        })
        rest = prismaRest.map((item) => ParticipantBase.parse(item));
      } else throw new Error("User not found");

      return { success: true, deletedID: deleted.id, participants: rest};
      
    } catch (error: any) {
      // Prisma throws if the record doesn't exist
      if (error.code === "P2025") {
        console.log(error)
        reply.status(404).send({ error: "Participant not found" });
        return;
      }
      console.error(error);
      reply.status(500).send({ error: error });
    }
  });


  //updates a participant as per provided data
  //unused
  // fastify.put('/participants/:id/update', { preHandler: verifySession() }, async (request, reply) => {

  //   const parseResult = ParticipantUpdate.safeParse(request.body);
  //   const { id } = paramsSchema.parse(request.params);
  //   if (!parseResult.success) {
  //     return reply.status(400).send({ 
  //       errors: parseResult.error.issues
  //     });
  //   }
  //   const participantData: ParticipantUpdateTypes = parseResult.data;
    
  //   const participant = participantData;

  //   try {
  //     const updatedForm = await prisma.participant.update({
  //       where: { id },
  //       data: participant
  //     });

  //     return updatedForm;
  //   } catch (err) {
  //     console.error(err);
  //     reply.status(500).send({ error: 'Failed to update form' });
  //   }
  // });

}