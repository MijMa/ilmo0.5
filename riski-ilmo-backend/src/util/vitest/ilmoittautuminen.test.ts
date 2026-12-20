import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { api, createTestEvent, deleteTestEvent, MISSING_ID } from "./testHelpers.js";
import { formPayload, participantPayload } from "./testPayloads.js";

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

//The backend checks answers against the form, so the sign-up page's rules can't be skipped
// by sending a request directly. Uses its own event so the tests above keep their counts.
describe("POST /form/:id/signup answer validation", () => {
  let checkedEvent: Awaited<ReturnType<typeof createTestEvent>>;
  let checkedFormId: string;

  //The test form plus a header (gets no answer), a required checkbox and a required radio
  beforeAll(async () => {
    checkedEvent = await createTestEvent();
    checkedFormId = checkedEvent.forms[0].id;
    const base = formPayload();
    const res = await api("PUT", "/form/update", {
      auth: true,
      body: {
        ...base,
        id: checkedFormId,
        eventId: checkedEvent.id,
        fields: [
          ...base.fields,
          { order: 3, label: ["Otsikko"], type: "header", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 4, label: ["Hyväksyn ehdot"], type: "checkbox", groupNumber: null, groupedTo: [], validators: ["checkboxrequired"], subFields: [] },
          { order: 5, label: ["Valitse", "A", "B"], type: "radio", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
        ],
      },
    });
    if (res.status !== 200) throw new Error("Updating test form failed: " + JSON.stringify(res.body));
  });
  afterAll(async () => { await deleteTestEvent(checkedEvent.id); });

  //Valid answers for the form above: one per field, the header skipped
  const answers = () => [
    { order: 0, value: "Seppo Sähkömies", subFields: [] },
    { order: 1, value: "seppo@example.com", subFields: [] },
    { order: 2, value: "Säpsin ja sähkötän", subFields: [{ order: 0, value: "Sähköllä" }] },
    { order: 3, value: "true", subFields: [] },
    { order: 4, value: "A", subFields: [] },
  ];
  const signup = (body: Record<string, unknown>) =>
    api("POST", `/form/${checkedFormId}/signup`, { body: { ...participantPayload(checkedFormId), ...body } });

  it("accepts valid answers and ignores hasAttended", async () => {
    const res = await signup({ answers: answers(), hasAttended: true });

    expect(res.status).toBe(201);
    expect(res.body.hasAttended).toBe(false);
  });

  it("does not validate a hidden \"opens\" subfield", async () => {
    const a = answers();
    a[2] = { order: 2, value: "", subFields: [{ order: 0, value: "" }] };

    const res = await signup({ answers: a });

    expect(res.status).toBe(201);
  });

  it("rejects an empty required answer", async () => {
    const a = answers();
    a[0].value = "";

    const res = await signup({ answers: a });

    expect(res.status).toBe(400);
  });

  it("rejects an empty required subfield that is shown", async () => {
    const a = answers();
    a[2].subFields[0].value = "";

    const res = await signup({ answers: a });

    expect(res.status).toBe(400);
  });

  it("rejects answers that don't match the form's fields", async () => {
    const tooFew = await signup({ answers: answers().slice(0, -1) });
    const extraSubField = answers();
    extraSubField[0].subFields = [{ order: 0, value: "x" }] as never[];
    const wrongSubFields = await signup({ answers: extraSubField });

    expect(tooFew.status).toBe(400);
    expect(wrongSubFields.status).toBe(400);
  });

  it("rejects an unchecked required checkbox and a value a checkbox can't have", async () => {
    const unchecked = answers();
    unchecked[3].value = "false";
    const invalid = answers();
    invalid[3].value = "kyllä";

    expect((await signup({ answers: unchecked })).status).toBe(400);
    expect((await signup({ answers: invalid })).status).toBe(400);
  });

  it("rejects a radio value that is not one of its options", async () => {
    const a = answers();
    a[4].value = "C";

    const res = await signup({ answers: a });

    expect(res.status).toBe(400);
  });

  it("rejects an overly long name", async () => {
    const res = await signup({ answers: answers(), name: "x".repeat(201) });

    expect(res.status).toBe(400);
  });
});
