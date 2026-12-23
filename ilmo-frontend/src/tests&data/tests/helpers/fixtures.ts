import { test as base, expect, type APIRequestContext } from '@playwright/test';
import type { Ilmoittautumislomake } from '../../../types/form-types';
import { addToCurrentDate } from '../../testData/testDateFunctions';

export { expect };

export const BACKEND_URL = process.env.VITE_BACKEND_URL ?? 'http://localhost:3000';
// The admin session saved by login.setup.ts. Tests that need a login use it as their storageState
export const AUTH_FILE = '.playwright-auth/admin.json';

type Field = Ilmoittautumislomake['fields'][0];
type FieldInput = Pick<Field, 'type' | 'label'> & Partial<Field>;
type CreatedEvent = { id: string, name: string, formId: string };

export const NAME_FIELD: FieldInput = { type: 'name', label: ['Nimi'], validators: ['required'] };
export const EMAIL_FIELD: FieldInput = {
  type: 'email', label: ['Sähköpostiosoite'], validators: ['email'],
};

// Fills in the defaults of a form's fields and numbers them in the given order
export const buildFields = (...fields: FieldInput[]): Field[] => fields.map((field, order) => ({
  groupNumber: null, groupedTo: [], validators: [], subFields: [], ...field, order,
}));

// Input fields in one group, so only one of them may be answered. firstOrder is the place of the
// first one in the form: each field lists the path of every field in the group
export const groupedInputs = (firstOrder: number, labels: string[]): FieldInput[] => {
  const groupedTo = labels.map((_, i) => `state.fields.${firstOrder + i}`);
  return labels.map((label) => ({ type: 'input', label: [label], groupNumber: 1, groupedTo }));
};

// A name no other test or earlier run uses
export const uniqueName = (label: string) =>
  `E2E ${label} ${Date.now()}-${Math.floor(Math.random() * 10_000)}`;

// Creates events and sign-ups through the API, so a test can skip those steps in the UI
class TestEvents {
  private createdIds: string[] = [];

  constructor(private api: APIRequestContext) {}

  // The logged-in admin's id, read from the session token. The admin pages list only own events
  private async getOwnerId(): Promise<string> {
    const { cookies } = await this.api.storageState();
    const token = cookies.find((cookie) => cookie.name === 'sAccessToken')?.value;
    if (!token) throw new Error(`No session token in ${AUTH_FILE}, run the setup project first`);
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString()).sub;
  }

  // Creates an event whose sign-up is open, unless the overrides say otherwise
  async create(
    label: string, fields: Field[], overrides: Record<string, unknown> = {},
  ): Promise<CreatedEvent> {
    const event = {
      name: uniqueName(label),
      owner: await this.getOwnerId(),
      description: 'Automaattitestin luoma tapahtuma',
      place: 'Paikannimi',
      startDate: addToCurrentDate(0, 0, 0, 2),
      endDate: addToCurrentDate(0, 0, 0, 4),
      signupStarts: addToCurrentDate(0, 0, -1),
      signupEnds: addToCurrentDate(0, 0, 0, 1),
      maxParticipants: 5,
      price: 5,
      hideParticipantNames: false,
      ...overrides,
    };
    const response = await this.api.post(`${BACKEND_URL}/event/create`, {
      data: { event, form: { fields } },
    });
    expect(response.status(), await response.text()).toBe(201);
    const created = await response.json();
    this.deleteAfterTest(created.id);
    return { id: created.id, name: created.name, formId: created.forms[0].id };
  }

  // Signs someone up. The answers are in form order, without headers and text blocks
  async signUp(formId: string, name: string, answers: string[]) {
    const data = {
      formId,
      name,
      userEmail: 'e2e@example.com',
      answers: answers.map((value, order) => ({ order, value, subFields: [] })),
    };
    let response = await this.api.post(`${BACKEND_URL}/form/${formId}/signup`, { data });
    // 409: another test signed someone up at the same moment, and the backend asks to try again
    for (let retry = 0; retry < 3 && response.status() === 409; retry++) {
      response = await this.api.post(`${BACKEND_URL}/form/${formId}/signup`, { data });
    }
    expect(response.status(), await response.text()).toBe(201);
  }

  // Marks an event for deletion, for events a test creates in the UI
  deleteAfterTest(id: string) {
    this.createdIds.push(id);
  }

  // Only existing events may be deleted: a missing one crashes the backend (issue #13).
  // One failed request doesn't stop the others
  async deleteAll() {
    await Promise.allSettled(
      this.createdIds.map((id) => this.api.delete(`${BACKEND_URL}/event/delete/${id}`)),
    );
  }
}

// Playwright's test with "testEvents", which deletes the test's events once the test ends
export const test = base.extend<{ testEvents: TestEvents }>({
  // The frontend gives up on requests after 500-800 ms, which a busy test machine can exceed.
  // Ignoring those limits leaves the waiting to Playwright's own timeouts
  context: async ({ context }, use) => {
    await context.addInitScript(() => {
      Object.defineProperty(XMLHttpRequest.prototype, 'timeout', { get: () => 0, set: () => {} });
    });
    await use(context);
  },
  testEvents: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({ storageState: AUTH_FILE });
    const testEvents = new TestEvents(api);
    await use(testEvents);
    await testEvents.deleteAll();
    await api.dispose();
  },
});
