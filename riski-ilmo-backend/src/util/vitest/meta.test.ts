import { describe, expect, it } from "vitest";
import { api } from "./testHelpers.js";

//handleResetDatabase
//The confirming test deletes ALL events, forms and participants in the database,
// so it only runs when ALLOW_WIPE_DB=true
describe("POST /meta/wipe-db", () => {
  it.skipIf(process.env.ALLOW_WIPE_DB !== "true")("wipes participants, forms and events", async () => {
    const res = await api("POST", "/meta/wipe-db", { body: {}, auth: true });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ message: "Database wiped successfully" });
  });

  it("rejects a request without a login", async () => {
    const res = await api("POST", "/meta/wipe-db", { body: {} });

    expect(res.status).toBe(401);
  });

  it("does not accept GET", async () => {
    const res = await api("GET", "/meta/wipe-db");

    expect(res.status).toBe(404);
  });
});
