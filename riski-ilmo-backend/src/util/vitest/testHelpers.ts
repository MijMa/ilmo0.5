import { eventPayload, formPayload } from "./testPayloads.js";

//Where the running backend is, and the admin user that ensureAdminUserExists() creates
export const API_URL = process.env.TEST_API_URL ?? `http://localhost:${process.env.HOSTURL ?? 3000}`;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export type ApiResponse = { status: number; body: any };

let accessToken: string | undefined;
let userId: string | undefined;

//Logs in as the admin once, using supertokens header based sessions instead of cookies
export async function login() {
  if (accessToken) return { accessToken, userId: userId!, email: ADMIN_EMAIL! };
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (same as the server's) to run the tests");
  }
  const res = await fetch(API_URL + "/auth/signin", {
    method: "POST",
    headers: { "content-type": "application/json", "st-auth-mode": "header", rid: "emailpassword" },
    body: JSON.stringify({
      formFields: [
        { id: "email", value: ADMIN_EMAIL },
        { id: "password", value: ADMIN_PASSWORD },
      ],
    }),
  });
  const body = await res.json();
  const token = res.headers.get("st-access-token");
  if (body.status !== "OK" || !token) {
    throw new Error("Admin login failed: " + JSON.stringify(body));
  }
  accessToken = token;
  userId = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString()).sub;
  return { accessToken, userId: userId!, email: ADMIN_EMAIL };
}

//Sends a request to the backend, logged in as admin when auth is true
export async function api(method: string, path: string, options: { body?: unknown; auth?: boolean } = {}): Promise<ApiResponse> {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) headers["content-type"] = "application/json";
  if (options.auth) headers.authorization = "Bearer " + (await login()).accessToken;

  const res = await fetch(API_URL + path, {
    method,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
  const text = await res.text();
  let body: any = text;
  try { body = JSON.parse(text); } catch { /* not json */ }
  return { status: res.status, body };
}

//Creates an event + form the same way the frontend does (handleCreateEnF), returns the created event
export async function createTestEvent(eventOverrides: Record<string, unknown> = {}) {
  const { userId } = await login();
  const res = await api("POST", "/event/create", {
    auth: true,
    body: { event: { ...eventPayload(), owner: userId, ...eventOverrides }, form: formPayload() },
  });
  if (res.status !== 201) throw new Error("Creating test event failed: " + JSON.stringify(res.body));
  return res.body as { id: string; forms: { id: string; eventId: string; fields: unknown[] }[]; [key: string]: any };
}

export async function deleteTestEvent(id: string) {
  await api("DELETE", "/event/delete/" + id, { auth: true });
}

//A valid uuid that does not exist in the database
export const MISSING_ID = "00000000-0000-4000-8000-000000000000";
