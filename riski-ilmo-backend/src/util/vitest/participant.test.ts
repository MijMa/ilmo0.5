import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { api, createTestEvent, deleteTestEvent } from "./testHelpers.js";
import { participantPayload } from "./testPayloads.js";

let event: Awaited<ReturnType<typeof createTestEvent>>;
let participant: ReturnType<typeof participantPayload> & { id: string };
beforeAll(async () => {
  event = await createTestEvent();
  const formId = event.forms[0].id;
  participant = (await api("POST", `/form/${formId}/signup`, { body: participantPayload(formId) })).body;
});
afterAll(async () => { await deleteTestEvent(event.id); });

//handleEditParticipants
describe("PUT /participants/updatemany", () => {
  it("updates a list of participants", async () => {
    const res = await api("PUT", "/participants/updatemany", {
      auth: true,
      body: [{ ...participant, name: "Seppo Muokattu" }],
    });

    expect(res.status).toBe(200);
    expect(res.body[0].name).toBe("Seppo Muokattu");
  });

  it("rejects a participant with an invalid email", async () => {
    const res = await api("PUT", "/participants/updatemany", {
      auth: true,
      body: [{ ...participant, userEmail: "s" }],
    });

    expect(res.status).toBe(400);
  });
});

//handleSetAttended
describe("PUT /participants/attend/:id", () => {
  it("sets attendance", async () => {
    const res = await api("PUT", "/participants/attend/" + participant.id, {
      auth: true,
      body: { hasAttended: true },
    });

    expect(res.status).toBe(200);
    expect(res.body.hasAttended).toBe(true);
  });

  it("rejects a non-boolean hasAttended", async () => {
    const res = await api("PUT", "/participants/attend/" + participant.id, {
      auth: true,
      body: { hasAttended: "yes" },
    });

    expect(res.status).toBe(400);
  });
});

//handleDeleteParticipant
describe("DELETE /participants/delete/:id", () => {
  it("refuses without a session", async () => {
    const res = await api("DELETE", "/participants/delete/" + participant.id);

    expect(res.status).toBe(401);
  });

  it("deletes a participant and returns the remaining ones", async () => {
    const res = await api("DELETE", "/participants/delete/" + participant.id, { auth: true });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ success: true, deletedID: participant.id, participants: [] });
  });
});
