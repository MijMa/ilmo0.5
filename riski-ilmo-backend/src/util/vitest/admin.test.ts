import { describe, expect, it } from "vitest";
import { api, login, MISSING_ID } from "./testHelpers.js";

//A throwaway admin created by the signup test and removed by the delete test
const newAdmin = { tenantId: "public", email: `vitest-${Date.now()}@example.com`, password: "Salasana123" };
let newAdminId: string;

//handleSignUp
describe("POST /admin/signup", () => {
  it("creates a new admin without returning a session", async () => {
    const res = await api("POST", "/admin/signup", { auth: true, body: newAdmin });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("OK");
    expect(res.body).not.toHaveProperty("session");
    newAdminId = res.body.user.id;
  });

  it("reports an already used email", async () => {
    const res = await api("POST", "/admin/signup", { auth: true, body: newAdmin });

    expect(res.body).toEqual({ status: "EMAIL_ALREADY_EXISTS_ERROR" });
  });
});

//handleFetchUser
describe("GET /user-info", () => {
  it("returns the logged in user's email", async () => {
    const { email } = await login();

    const res = await api("GET", "/user-info", { auth: true });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ email });
  });

  it("refuses without a session", async () => {
    const res = await api("GET", "/user-info");

    expect(res.status).toBe(401);
  });
});

//handleFetchAdmins
describe("GET /admins", () => {
  it("returns admins with only id, tenantIds and emails", async () => {
    const res = await api("GET", "/admins", { auth: true });

    expect(res.status).toBe(200);
    const created = res.body.find((admin: { id: string }) => admin.id === newAdminId);
    expect(Object.keys(created).sort()).toEqual(["emails", "id", "tenantIds"]);
  });

  it("refuses without a session", async () => {
    const res = await api("GET", "/admins");

    expect(res.status).toBe(401);
  });
});

//handleDeleteAdmin
describe("DELETE /delete-admin/:id", () => {
  it("deletes an admin", async () => {
    const res = await api("DELETE", "/delete-admin/" + newAdminId, { auth: true });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "OK" });
  });

  it("errors for a user that does not exist", async () => {
    const res = await api("DELETE", "/delete-admin/" + MISSING_ID, { auth: true });

    expect(res.status).toBe(500);
  });
});
