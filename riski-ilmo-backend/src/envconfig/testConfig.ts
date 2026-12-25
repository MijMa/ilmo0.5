
// The environment variables of the backend tests: the env's value, or a local default if it isn't set.
// Locally the envs come from .env in the riski-ilmo-backend folder. Keep the same entries in both.
// Separate from config.ts, which needs dotenv: the test container doesn't install it.
export const testConfig = {
  // Where the running backend is. In compose: http://riski_ilmo_backend:3000
  TEST_API_URL: process.env.TEST_API_URL ?? "http://localhost:3000",
  PORT: 3000,
  // Must be the same as the server's, see ADMIN_EMAIL and ADMIN_PASSWORD in config.ts
  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "admin@admin.fi",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "StrongPassword123!",
};
