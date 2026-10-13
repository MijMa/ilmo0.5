import EmailPassword from "supertokens-node/recipe/emailpassword";
import UserRoles from "supertokens-node/recipe/userroles";
import SuperTokens from 'supertokens-node';

export async function ensureAdminUserExists() {
  const email = process.env.ADMIN_EMAIL!;
  const password = process.env.ADMIN_PASSWORD!;

  const users = await SuperTokens.listUsersByAccountInfo("public", { email: email, });
      if (users.length > 0) {
      console.log("Admin user already exists:", users[0].id);
      return;
  }
  await UserRoles.createNewRoleOrAddPermissions("admin", []);
  const result = await EmailPassword.signUp("public", email, password);
  if (result.status !== "OK") throw new Error(result.status);
  await UserRoles.addRoleToUser("public", result.user.id, "admin"); // initial admin
  // await UserRoles.createNewRoleOrAddPermissions("admin", []); #TODO
  // await UserRoles.addRoleToUser("public", result.id, "admin"); // my first admin role'd user
  console.log("Admin user creation says:", result);
}