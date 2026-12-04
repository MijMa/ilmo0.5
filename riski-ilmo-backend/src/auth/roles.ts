//SuperTokens role names used by the backend
export const ROLES = {
  //Regular admins created through /admin/signup, listed on the user management page
  admin: "ilmo-admin",
  //The admin created from ADMIN_EMAIL on startup; can add users and cannot be deleted
  superadmin: "ilmo-superadmin",
} as const;
