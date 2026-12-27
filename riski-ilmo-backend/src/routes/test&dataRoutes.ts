import { FastifyInstance, FastifyRequest } from "fastify";
import { prisma } from "../lib/initprisma.js"
import { verifySession } from "supertokens-node/recipe/session/framework/fastify";
import UserRoles from "supertokens-node/recipe/userroles";
import { ROLES } from "../auth/roles.js";

export const metaRoutes = async (fastify: FastifyInstance) => {
    //Deletes ALL events, forms and participants
    fastify.post("/wipe-db", {
        preHandler: verifySession<FastifyRequest>({ //only the superadmin can wipe the database
            overrideGlobalClaimValidators: async (globalValidators) => [
                ...globalValidators,
                UserRoles.UserRoleClaim.validators.includes(ROLES.superadmin),
            ],
        })
    }, async (request, reply) => {
        
        try {
            await prisma.participant.deleteMany();
            await prisma.form.deleteMany();
            await prisma.event.deleteMany();
            // await prisma.user.deleteMany();
            return reply.status(200).send({ message: "Database wiped successfully" });

        } catch (error) {
            console.error(error);
            return reply.status(500).send({ error: "Failed to wipe database" });
        }
  });

  //This is for compose services' healthcheck
  fastify.get('/health', async () => 'OK');
}