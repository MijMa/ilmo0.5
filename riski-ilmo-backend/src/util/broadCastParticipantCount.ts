import { IncomingMessage, ServerResponse } from "http";
import { getFormsParticipantCount } from "./../routes/participant/participant.service.js";

type FastifyReply = {
  reply: ServerResponse<IncomingMessage>
}

export async function broadcastParticipantCount (formId: string, clients: Set<FastifyReply["reply"]>) {
  const count = await getFormsParticipantCount(formId); // fetch latest count

  for (const client of clients) {
    client.write(`data: ${count}\n\n`);
    client.write(`data: ${count}\n\n`);
  }
}
