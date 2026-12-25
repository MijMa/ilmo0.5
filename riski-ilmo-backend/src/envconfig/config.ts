import "dotenv/config"; // Reads .env, if there is one, before the values below are set

// Every environment variable the backend uses: the env's value, or a local default if it isn't set.
// With the defaults the backend runs locally without a .env file.
// Mirrors .env: when an entry is added, renamed or removed here, do the same in every env file.
export const config = {
  APP_NAME: process.env.APP_NAME ?? "riski-ilmo-backend",
  // .env.postgres and .env.supertokens must use the same user and password, see README.md
  DATABASE_URL: process.env.DATABASE_URL ?? "postgresql://postgres:1234@localhost:5432/postgres",
  ENVIRONMENT: process.env.ENVIRONMENT ?? "development",
  // Options: off, if-empty, reset. reset deletes every event on every start: production must set off
  SEED_MODE: process.env.SEED_MODE ?? "reset",
  PORT: Number(process.env.PORT ?? 3000),

  MAX_STREAM_CONNECTIONS: Number(process.env.MAX_STREAM_CONNECTIONS ?? 200),

  ADMIN_EMAIL: process.env.ADMIN_EMAIL ?? "admin@admin.fi",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD ?? "StrongPassword123!",

  API_DOMAIN: process.env.API_DOMAIN ?? "http://localhost:3000",
  WEBSITE_DOMAIN: process.env.WEBSITE_DOMAIN ?? "http://localhost:5173",

  NODE_ENV: process.env.NODE_ENV ?? "development",
  SUPERTOKENS_CORE_URI: process.env.SUPERTOKENS_CORE_URI ?? "http://localhost:3567",

  // Email values belong only in the actual envs, never here: some are secrets and the repo is public.
  // They are undefined locally, where email is disabled. Only "true" sends real email
  MAIL_ENABLED: process.env.MAIL_ENABLED ?? "false",
  MAILSENDER: process.env.MAILSENDER,
  MAILSENDERADDRESS: process.env.MAILSENDERADDRESS,
  LOGIN_URL: process.env.LOGIN_URL,
  GOOGLE_EMAIL_SENDER: process.env.GOOGLE_EMAIL_SENDER,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  GOOGLE_REFRESH_TOKEN: process.env.GOOGLE_REFRESH_TOKEN,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS,
};
