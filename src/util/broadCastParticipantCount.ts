import { IncomingMessage, ServerResponse } from "http";
import { getFormsParticipantCount } from "./../routes/participant/participant.service.js";

//Sends the latest participant count only to the streams watching associated form
export async function broadcastParticipantCount(
  formId: string,
  clients: Map<string, Set<ServerResponse<IncomingMessage>>>
) {
  const formClients = clients.get(formId);
  if (!formClients || formClients.size === 0) return; //nobody watching, skip the query

  const count = await getFormsParticipantCount(formId); // get latest count
  for (const client of formClients) {
    client.write(`data: ${count}\n\n`);
  }
}
