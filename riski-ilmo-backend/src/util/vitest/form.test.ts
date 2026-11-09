import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { api, createTestEvent, deleteTestEvent, MISSING_ID } from "./testHelpers.js";
import { formPayload, participantPayload } from "./testPayloads.js";

let event: Awaited<ReturnType<typeof createTestEvent>>;
let formId: string;
beforeAll(async () => {
  event = await createTestEvent();
  formId = event.forms[0].id;
  await api("POST", `/form/${formId}/signup`, { body: participantPayload(formId) });
});
afterAll(async () => { await deleteTestEvent(event.id); });

//handleEditForm
describe("PUT /form/update", () => {
  it("updates a form from the frontend payload", async () => {
    const res = await api("PUT", "/form/update", {
      auth: true,
      body: { ...formPayload(), id: formId, eventId: event.id },
    });

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(formId);
  });

  it("rejects a form without fields", async () => {
    const { fields, ...formWithoutFields } = { ...formPayload(), id: formId, eventId: event.id };

    const res = await api("PUT", "/form/update", { auth: true, body: formWithoutFields });

    expect(res.status).toBe(400);
  });
});

//handleFetchParticipants
describe("GET /form/:id/participants/data", () => {
  it("returns full participant data of a form", async () => {
    const res = await api("GET", `/form/${formId}/participants/data`, { auth: true });

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toMatchObject({ name: "Seppo Sähkömies", formId });
  });

  it("returns 404 for a form with no participants", async () => {
    const res = await api("GET", `/form/${MISSING_ID}/participants/data`, { auth: true });

    expect(res.status).toBe(404);
  });
});
