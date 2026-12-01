//Payloads mirroring what the frontend sends, based on
// ilmo-frontend/src/tests&data/initial*State.ts and the network handlers.
//Emails use example.com so possible confirmation mails go nowhere.

//Tapahtuma, as sent by handleCreateEnF / handleEditEvent
export const eventPayload = () => ({
  id: "",
  name: "Vitest-tapahtuma",
  owner: "",
  description: "Automaattitestin luoma tapahtuma",
  place: "Paikannimi",
  startDate: "2026-06-06T16:16:00.000Z",
  endDate: "2027-07-07T17:17:00.000Z",
  maxParticipants: 7,
  signupStarts: "2026-05-05T15:15:00.000Z",
  signupEnds: "2027-04-04T14:14:00.000Z",
  price: 4.2,
  createdAt: "",
  updatedAt: "",
  hideParticipantNames: false,
  forms: [],
});

//Ilmoittautumislomake, as sent by handleCreateEnF / handleEditForm
export const formPayload = () => ({
  id: "",
  eventId: "",
  fields: [
    { order: 0, label: ["Nimi"], type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
    { order: 1, label: ["Sähköpostiosoite"], type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
    {
      order: 2, label: ["input1"], type: "input", groupNumber: null, groupedTo: [], validators: [],
      subFields: [{ order: 0, label: ["subinput1"], type: "input", opens: true, groupNumber: null, groupedTo: [], validators: ["required"] }],
    },
  ],
  participants: [],
});

//Osallistuja, as sent by handleCreateSignup (formId, name and userEmail filled in from answers)
export const participantPayload = (formId: string) => ({
  id: "",
  formId,
  name: "Seppo Sähkömies",
  userEmail: "seppo@example.com",
  hasAttended: false,
  answers: [
    { order: 0, value: "Seppo Sähkömies", subFields: [] },
    { order: 1, value: "seppo@example.com", subFields: [] },
    { order: 2, value: "Säpsin ja sähkötän", subFields: [{ order: 0, value: "" }] },
  ],
});
