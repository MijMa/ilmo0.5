//Payloads mirroring what the frontend sends, based on
// ilmo-frontend/src/tests&data/initial*State.ts and the network handlers.
//Emails use example.com so possible confirmation mails go nowhere.
import { addToCurrentDate } from "./testDateFunctions.js";

//Tapahtuma, as sent by handleCreateEnF / handleEditEvent
export const eventPayload = () => ({
  id: "",
  name: "Vitest-tapahtuma",
  owner: "",
  description: "Automaattitestin luoma tapahtuma",
  place: "Paikannimi",
  //Relative dates keep the sign-up window open whenever the tests run
  startDate: addToCurrentDate(0, 0, 31),
  endDate: addToCurrentDate(0, 0, 31, 4),
  maxParticipants: 7,
  signupStarts: addToCurrentDate(0, 0, -1),
  signupEnds: addToCurrentDate(0, 0, 30),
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
    //input1 is answered, so its required "opens" subfield shows and needs an answer too
    { order: 2, value: "Säpsin ja sähkötän", subFields: [{ order: 0, value: "Sähköllä" }] },
  ],
});
