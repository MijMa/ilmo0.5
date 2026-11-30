# Development Environment Rules

## Tooling and Dependencies

The development environment is intentionally kept minimal.

## Dependency Management

- Use pnpm for Node.js projects.
- Respect existing package.json and pnpm-lock.yaml files.
- Do not globally install project-specific dependencies.
- Do not modify the development container Dockerfile
  without asking first.
- Do not modify Docker Compose configuration without
  asking first.

## Development Environment

- The development container is the primary workspace.
- Application dependencies belong to their respective projects.
- System-level tooling belongs in the development
  container Dockerfile.
- Do not assume sudo or root access is available.
- Do not attempt privilege escalation.

## Missing Tooling

If a task requires unavailable tooling, stop and ask
the user rather than silently changing the environment.

Suggest the appropriate installation method:
- Dev Container Dockerfile for permanent system tooling.
- pnpm for project dependencies.
- Docker Compose for additional services.