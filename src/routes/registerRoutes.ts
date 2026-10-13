import type { FastifyInstance } from "fastify";

import {
  eventCrudRoutes,
  formCrudRoutes,
  participantCrudRoutes,
  metaRoutes,
  ilmoittautuminenRoutes,
  participantStreamRoutes,
} from "./routeBarrel.js";
import { adminRoutes } from "./adminRoutes.js";

export async function registerRoutes(fastify: FastifyInstance) {
  await fastify.register(eventCrudRoutes, { prefix: "/event" });
  await fastify.register(formCrudRoutes);
  await fastify.register(participantCrudRoutes);

  await fastify.register(ilmoittautuminenRoutes);
  await fastify.register(participantStreamRoutes);

  await fastify.register(metaRoutes, { prefix: "/meta" });

  await fastify.register(adminRoutes);
}