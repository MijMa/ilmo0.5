import { IncomingMessage, ServerResponse } from "http";
import { getFormsParticipantCount } from "./../routes/participant/participant.service.js";

//Sends the latest participant count only to the streams watching associated form
export async function broadcastParticipantCount(
  formId: string,
  clients: Map<string, Set<ServerResponse<IncomingMessage>>>
) {
  const formClients = clients.get(formId);
  if (!formClients || formClients.size === 0) return; //nobody watching, skip the query

  // Callers don't await this, so an error here (e.g. the form was just deleted)
  // must be caught: an unhandled rejection would crash the whole server
  try {
    const counts = await getFormsParticipantCount(formId); // get latest counts
    for (const client of formClients) {
      client.write(`data: ${JSON.stringify(counts)}\n\n`);
    }
  } catch (error) {
    console.error("Participant count broadcast failed:", error);
  }
}
