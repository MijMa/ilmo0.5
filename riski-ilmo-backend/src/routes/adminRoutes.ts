import { verifySession } from "supertokens-node/recipe/session/framework/fastify";
import { deleteUser, getUsersNewestFirst, getUsersOldestFirst } from "supertokens-node";
import supertokens from "supertokens-node";
import UserRoles from "supertokens-node/recipe/userroles";

import { FastifyInstance, FastifyRequest } from "fastify";
import { SessionRequest } from "supertokens-node/framework/fastify";
import EmailPassword from "supertokens-node/recipe/emailpassword";
import { transporter } from "../email/transporters.js";
import { mails } from "../email/mails.js";
import { ROLES } from "../auth/roles.js";


type signupRequestBody = {tenantId: string, email: string, password: string}

export const adminRoutes = async (fastify: FastifyInstance) => {

    //custom route instead of recipe so we avoid breaking typescript and api and rules 
    //The purpose of this endpoint is to enable user creation without immediately signing in
    // the user that has been created.
    //Note that there's also an override written into supertokens recipe api.signupPOST
    fastify.post("/admin/signup", {
        preHandler: verifySession<FastifyRequest>({ //only the superadmin can create new users
            overrideGlobalClaimValidators: async (globalValidators) => [
                ...globalValidators,
                UserRoles.UserRoleClaim.validators.includes(ROLES.superadmin),
            ],
        })
    }, 
    async (request, response) => {
        const session = (request as SessionRequest).session;
        if (!session) {
            response.status(404).send({ error: "session not found" });
            return;
        }

        const signupBody: signupRequestBody = request.body as signupRequestBody;
        try {
            const response = await EmailPassword.signUp(signupBody.tenantId, signupBody.email, signupBody.password);
            if (response.status === "OK") {
                await UserRoles.addRoleToUser("public", response.user.id, ROLES.admin);
                await transporter.sendMail(mails.accountAddedFor(signupBody.email));
                return {
                    status: "OK",
                    user: response.user,
                    session: undefined, //palauttaa undefined joka estää automaattikirjautumisen
                };
            }
            if (response.status === "EMAIL_ALREADY_EXISTS_ERROR") {
                return {
                    status: "EMAIL_ALREADY_EXISTS_ERROR",
                };
            }
            return response; //fallback for other errrors
        } catch (error) {
            return error;
        }
    })
  
    // Returns the whole email to user
    fastify.get("/user-info", { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
        const session = (request as SessionRequest).session;
        if (!session) {
            reply.status(404).send({ error: "Session not found" });
            return;
        }
        const userId = session.getUserId();
        const user = await supertokens.getUser(userId);
        if (!user) {
            reply.status(404).send({ error: "Admin user not found" });
            return;
        }
        reply.send({ email: user.emails[0] });
    });

    //Get the users with the ilmo-admin role, or at least the parts of the data we wish to show
    fastify.get("/admins", { preHandler: verifySession<FastifyRequest>() }, async (req, res) => {
        try {
            const roleResponse = await UserRoles.getUsersThatHaveRole("public", ROLES.admin);
            if (roleResponse.status !== "OK") return [];
            const usersResponse = await getUsersOldestFirst({ limit: 200, tenantId: "public" });
            const admins = usersResponse.users.filter((user) => roleResponse.users.includes(user.id));
            const destructuredUsers = admins.map(({id, tenantIds, emails}) => {
                return {id, tenantIds, emails}
            });
            return(destructuredUsers);
        } catch (err) {
            console.error(err);
            return res.status(500).send({error: "Failed to retrieve admins"});
        }
    });
    //Delete a admin
    fastify.delete("/delete-admin/:id", { preHandler: verifySession<FastifyRequest>() }, async (request, reply) => {
        const { id } = request.params as { id: string };
        const user = await supertokens.getUser(id);

        if (!user) throw new Error("User not found"); // Check email
        const email = user.emails?.[0];
        const { roles } = await UserRoles.getRolesForUser("public", id);
        if (roles.includes(ROLES.superadmin)) {
            throw new Error("This user cannot be deleted");
        }

        try {
            const usersResponse = await deleteUser(id);
            await transporter.sendMail(mails.accountDeletedFor(email));
            return(usersResponse);
        } catch (err) {
            console.error(err);
            return reply.status(500).send({error: "Failed to remove admin user"});
        }
    });

}
