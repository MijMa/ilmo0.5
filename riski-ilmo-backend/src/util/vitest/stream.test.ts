import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { API_URL, api, createTestEvent, deleteTestEvent, MISSING_ID } from "./testHelpers.js";
import { participantPayload } from "./testPayloads.js";

let event: Awaited<ReturnType<typeof createTestEvent>>;
let formId: string;
beforeAll(async () => {
  event = await createTestEvent();
  formId = event.forms[0].id;
  await api("POST", `/form/${formId}/signup`, { body: participantPayload(formId) });
});
afterAll(async () => { await deleteTestEvent(event.id); });

//Opens the stream like the frontend's EventSource does, reads the first message and disconnects
async function readFirstMessage(id: string) {
  const controller = new AbortController();
  const res = await fetch(API_URL + "/participantcountstream/" + id, { signal: controller.signal });
  const { value } = await res.body!.getReader().read();
  controller.abort();
  return { contentType: res.headers.get("content-type"), message: new TextDecoder().decode(value) };
}

//establishpantCountStream
describe("GET /participantcountstream/:id", () => {
  it("streams the current participant counts as an SSE message", async () => {
    const { contentType, message } = await readFirstMessage(formId);

    expect(contentType).toBe("text/event-stream");
    expect(message).toBe("data: " + JSON.stringify({
      participants: 1,
      maxParticipants: 7,
      reserveParticipants: 0,
      maxReserveParticipants: null,
    }) + "\n\n");
  });

  it("returns 404 instead of a stream for a form that does not exist", async () => {
    const res = await fetch(API_URL + "/participantcountstream/" + MISSING_ID);

    expect(res.status).toBe(404);
  });
});
