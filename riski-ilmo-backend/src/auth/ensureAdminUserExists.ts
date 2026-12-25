import EmailPassword from "supertokens-node/recipe/emailpassword";
import UserRoles from "supertokens-node/recipe/userroles";
import SuperTokens from 'supertokens-node';
import { ROLES } from "./roles.js";
import { config } from "../envconfig/config.js";

//Creates the roles and the superadmin user from ADMIN_EMAIL/ADMIN_PASSWORD if they are missing
//Returns the superadmin's SuperTokens user id
export async function ensureAdminUserExists(): Promise<string> {
  const email = config.ADMIN_EMAIL;
  const password = config.ADMIN_PASSWORD;

  await UserRoles.createNewRoleOrAddPermissions(ROLES.admin, []);
  await UserRoles.createNewRoleOrAddPermissions(ROLES.superadmin, []);

  const users = await SuperTokens.listUsersByAccountInfo("public", { email: email, });
  if (users.length > 0) {
    // Also gives the role to a superadmin created before roles existed (no-op if it has it)
    await UserRoles.addRoleToUser("public", users[0].id, ROLES.superadmin);
    console.log("Admin user already exists:", users[0].id);
    return users[0].id;
  }
  const result = await EmailPassword.signUp("public", email, password);
  if (result.status !== "OK") throw new Error(result.status);
  await UserRoles.addRoleToUser("public", result.user.id, ROLES.superadmin);
  await UserRoles.addRoleToUser("public", result.user.id, ROLES.admin); // so it shows in the list
  console.log("Admin user creation says:", result);
  return result.user.id;
}
