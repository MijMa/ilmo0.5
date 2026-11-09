import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { api, createTestEvent, deleteTestEvent, login, MISSING_ID } from "./testHelpers.js";
import { eventPayload, formPayload } from "./testPayloads.js";

let event: Awaited<ReturnType<typeof createTestEvent>>;
beforeAll(async () => { event = await createTestEvent(); });
afterAll(async () => { await deleteTestEvent(event.id); });

//handleCreateEnF
describe("POST /event/create", () => {
  it("creates an event with its form from the frontend payload", async () => {
    const { userId } = await login();
    const res = await api("POST", "/event/create", {
      auth: true,
      body: { event: { ...eventPayload(), owner: userId }, form: formPayload() },
    });

    expect(res.status).toBe(201);
    expect(res.body.forms).toHaveLength(1);
    await deleteTestEvent(res.body.id);
  });

  it("rejects an event without a name", async () => {
    const res = await api("POST", "/event/create", {
      auth: true,
      body: { event: { ...eventPayload(), name: "" }, form: formPayload() },
    });

    expect(res.status).toBe(400);
  });
});

//handleEditEvent
describe("PUT /event/update", () => {
  it("updates an existing event", async () => {
    const res = await api("PUT", "/event/update", {
      auth: true,
      body: { ...eventPayload(), id: event.id, owner: event.owner, name: "Vitest-tapahtuma muokattu" },
    });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Vitest-tapahtuma muokattu");
  });

  it("rejects a negative price", async () => {
    const res = await api("PUT", "/event/update", {
      auth: true,
      body: { ...eventPayload(), id: event.id, owner: event.owner, price: -5 },
    });

    expect(res.status).toBe(400);
  });
});

//handleDeleteEvent
describe("DELETE /event/delete/:id", () => {
  it("deletes an event", async () => {
    const throwaway = await createTestEvent();

    const res = await api("DELETE", "/event/delete/" + throwaway.id, { auth: true });

    expect(res.status).toBe(200);
  });

  it("refuses to delete without a session", async () => {
    const res = await api("DELETE", "/event/delete/" + event.id);

    expect(res.status).toBe(401);
  });
});

//handleFetchSignupEvent
describe("GET /event/:id", () => {
  it("returns the public event for a form id, without owner or timestamps", async () => {
    const res = await api("GET", "/event/" + event.forms[0].id);

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id: event.id, price: 4.2 });
    expect(res.body).not.toHaveProperty("owner");
    expect(res.body).not.toHaveProperty("createdAt");
  });

  it("errors when the form does not exist", async () => {
    const res = await api("GET", "/event/" + MISSING_ID);

    expect(res.status).toBe(500);
  });
});

//handleFetchEventLists
describe("GET /event/events", () => {
  it("returns the three event lists for the logged in user", async () => {
    const res = await api("GET", "/event/events", { auth: true });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("newEvents");
    expect(res.body).toHaveProperty("upcomingEvents");
    expect(res.body).toHaveProperty("pastEvents");
  });

  it("refuses without a session", async () => {
    const res = await api("GET", "/event/events");

    expect(res.status).toBe(401);
  });
});

//handleFetchAllEvents
describe("GET /event/users-events", () => {
  it("returns all events of the logged in user", async () => {
    const res = await api("GET", "/event/users-events", { auth: true });

    expect(res.status).toBe(200);
    expect(res.body.map((e: { id: string }) => e.id)).toContain(event.id);
  });

  it("refuses without a session", async () => {
    const res = await api("GET", "/event/users-events");

    expect(res.status).toBe(401);
  });
});
