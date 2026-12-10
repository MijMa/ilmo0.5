import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { api, createTestEvent, deleteTestEvent, MISSING_ID } from "./testHelpers.js";
import { participantPayload } from "./testPayloads.js";

let event: Awaited<ReturnType<typeof createTestEvent>>;
let formId: string;
beforeAll(async () => {
  event = await createTestEvent();
  formId = event.forms[0].id;
});
afterAll(async () => { await deleteTestEvent(event.id); });

//handleFetchForm
describe("GET /ilmoittautuminen/form/:id", () => {
  it("returns the form for a valid uuid", async () => {
    const res = await api("GET", "/ilmoittautuminen/form/" + formId);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: formId, eventId: event.id });
  });

  it("rejects an id that is not a uuid", async () => {
    const res = await api("GET", "/ilmoittautuminen/form/not-a-uuid");

    expect(res.status).toBe(400);
  });
});

//handleCreateSignup
describe("POST /form/:id/signup", () => {
  it("signs a participant up to a form", async () => {
    const res = await api("POST", `/form/${formId}/signup`, { body: participantPayload(formId) });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: "Seppo Sähkömies", formId });
  });

  it("rejects a signup with an invalid email", async () => {
    const res = await api("POST", `/form/${formId}/signup`, {
      body: { ...participantPayload(formId), userEmail: "not-an-email" },
    });

    expect(res.status).toBe(400);
  });
});

//handleFetchNames (runs after the signup above)
describe("GET /form/:id/participants/names", () => {
  it("returns participant names", async () => {
    const res = await api("GET", `/form/${formId}/participants/names`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual(["Seppo Sähkömies"]);
  });

  it("returns an empty list for a form that does not exist", async () => {
    const res = await api("GET", `/form/${MISSING_ID}/participants/names`);

    expect(res.body).toEqual([]);
  });
});

//handleFetchParticipantCount (runs after the signup above)
describe("GET /form/:id/participants/count", () => {
  it("returns participant and reserve counts with their limits", async () => {
    const res = await api("GET", `/form/${formId}/participants/count`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      participants: 1,
      maxParticipants: 7,
      reserveParticipants: 0,
      maxReserveParticipants: null, // the test event has no reserve list
    });
  });

  it("returns 404 for a form that does not exist", async () => {
    const res = await api("GET", `/form/${MISSING_ID}/participants/count`);

    expect(res.status).toBe(404);
  });
});
