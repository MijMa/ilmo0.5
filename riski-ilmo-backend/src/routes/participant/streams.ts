import { FastifyInstance } from "fastify";
import { getFormsParticipantCount } from "./participant.service.js";
import { IncomingMessage, ServerResponse } from "http";

type StreamClient = ServerResponse<IncomingMessage>;

//Open participant count streams, grouped by the form they are watching
export const streamClients: Map<string, Set<StreamClient>> = new Map();
let connectionCount = 0;

const addStreamClient = (formId: string, client: StreamClient) => {
  const clients = streamClients.get(formId) ?? new Set<StreamClient>();
  clients.add(client);
  streamClients.set(formId, clients);
  connectionCount++;
};

const removeStreamClient = (formId: string, client: StreamClient) => {
  const clients = streamClients.get(formId);
  if (!clients?.delete(client)) return;
  connectionCount--;
  if (clients.size === 0) streamClients.delete(formId); //don't keep empty sets around
};

export const participantStreamRoutes = async (fastify: FastifyInstance) => {  
  //Subscribe a user to a participant count stream
  fastify.get('/participantcountstream/:id', async (request, reply) => {
    const MAX_CONNECTIONS = process.env.VITE_MAX_STREAM_CONNECTIONS ?? 200;
    if (connectionCount >= +MAX_CONNECTIONS) {
      reply.code(429).send('Too many connections');
      return;
    }
    const { id } = request.params as { id: string };
    // Fetched before any stream headers, so an unknown form gets a normal 404 reply
    const { count } = await getFormsParticipantCount(id);

    reply.raw.setHeader('Access-Control-Allow-Origin', process.env.ENVIRONMENT === "development"
      ? "http://localhost:5173"
      : process.env.WEBSITE_URL!);
    reply.raw.setHeader('Access-Control-Allow-Credentials', 'true');
    reply.raw.setHeader('Access-Control-Allow-Headers', 'Content-Type, Cache-Control, Connection');
    reply.raw.setHeader('Content-Type', 'text/event-stream');
    reply.raw.setHeader('Cache-Control', 'no-cache');
    reply.raw.setHeader('Connection', 'keep-alive');
    // reply.raw.flushHeaders();

    // reply.raw.write(JSON.stringify(count))
    reply.raw.write(`data: ${JSON.stringify(count)}\n\n`); //Every message must end with 2 newlines

    //Registered after the first message, so a broadcast can't arrive before the initial count
    addStreamClient(id, reply.raw);

    request.raw.on("close", () => {
      removeStreamClient(id, reply.raw);
      reply.raw.end();
    })
  })

  fastify.options('/participantcountstream/:id', (request, reply) => {
    reply.header('Access-Control-Allow-Origin', process.env.ENVIRONMENT === "development"
      ? "http://localhost:5173"
      : process.env.WEBSITE_DOMAIN);
    reply.header('Access-Control-Allow-Credentials', 'true');
    reply.header('Access-Control-Allow-Headers', 'Content-Type, Cache-Control, Connection');
    reply.header('Access-Control-Allow-Methods', 'GET, OPTIONS');
    reply.send();
  });

}
