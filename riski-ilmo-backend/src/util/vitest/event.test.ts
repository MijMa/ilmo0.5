import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { api, createTestEvent, deleteTestEvent, login, MISSING_ID } from "./testHelpers.js";
import { eventPayload, formPayload } from "./testPayloads.js";
import { addToCurrentDate } from "./testDateFunctions.js";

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

//handleFetchPublicEvents
describe("GET /event/public-events", () => {
  //Times are close to now so these events sort first and fit in the 10 event limits,
  //even when the database has other events
  let open: Awaited<ReturnType<typeof createTestEvent>>;
  let openNoDates: Awaited<ReturnType<typeof createTestEvent>>;
  let openingSoon: Awaited<ReturnType<typeof createTestEvent>>;
  let closed: Awaited<ReturnType<typeof createTestEvent>>;
  const idsOf = (events: { id: string }[]) => events.map((e) => e.id);
  const timeOf = (iso: string) => new Date(iso).getTime();

  beforeAll(async () => {
    open = await createTestEvent({
      startDate: addToCurrentDate(0, 0, 0, 1), endDate: addToCurrentDate(0, 0, 0, 2),
      signupStarts: addToCurrentDate(0, 0, -1), signupEnds: addToCurrentDate(0, 0, 0, 0, 30),
    });
    //No sign-up dates: open from creation until the event starts
    openNoDates = await createTestEvent({
      startDate: addToCurrentDate(0, 0, 0, 2), endDate: addToCurrentDate(0, 0, 0, 3),
      signupStarts: "", signupEnds: "", //Empty like the frontend sends, stored as null
    });
    openingSoon = await createTestEvent({ signupStarts: addToCurrentDate(0, 0, 0, 0, 5) });
    closed = await createTestEvent({
      startDate: addToCurrentDate(0, 0, 0, 3), endDate: addToCurrentDate(0, 0, 0, 4),
      signupStarts: addToCurrentDate(0, 0, -2), signupEnds: addToCurrentDate(0, 0, 0, -1),
    });
  });
  afterAll(async () => {
    await Promise.all([open, openNoDates, openingSoon, closed].map((e) => deleteTestEvent(e.id)));
  });

  it("works without a session and returns at most 10 events per list", async () => {
    const res = await api("GET", "/event/public-events");

    expect(res.status).toBe(200);
    expect(res.body.openEvents.length).toBeLessThanOrEqual(10);
    expect(res.body.openingSoonEvents.length).toBeLessThanOrEqual(10);
  });

  it("puts events in the right list, using the null date rules", async () => {
    const res = await api("GET", "/event/public-events");
    const openIds = idsOf(res.body.openEvents);
    const soonIds = idsOf(res.body.openingSoonEvents);

    expect(openIds).toContain(open.id);
    expect(openIds).toContain(openNoDates.id);
    expect(openIds).not.toContain(openingSoon.id);
    expect(soonIds).toContain(openingSoon.id);
    expect([...openIds, ...soonIds]).not.toContain(closed.id);
  });

  it("sorts open events by start date and opening soon events by sign-up start", async () => {
    const res = await api("GET", "/event/public-events");
    const starts = res.body.openEvents.map((e: { startDate: string }) => timeOf(e.startDate));
    const opens = res.body.openingSoonEvents.map((e: { signupStarts: string }) => timeOf(e.signupStarts));

    expect(starts).toEqual([...starts].sort((a, b) => a - b));
    expect(opens).toEqual([...opens].sort((a, b) => a - b));
  });

  it("sends no owner, timestamps, form fields or participants", async () => {
    const res = await api("GET", "/event/public-events");

    //Every event of both lists, each form may only carry its id
    for (const e of [...res.body.openEvents, ...res.body.openingSoonEvents]) {
      expect(e).not.toHaveProperty("owner");
      expect(e).not.toHaveProperty("createdAt");
      expect(e).not.toHaveProperty("updatedAt");
      for (const form of e.forms) expect(Object.keys(form)).toEqual(["id"]);
    }
    const sent = res.body.openEvents.find((e: { id: string }) => e.id === open.id);
    expect(sent).toMatchObject({ price: 4.2, forms: [{ id: open.forms[0].id }] });
  });
});
