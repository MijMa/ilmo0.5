import { Tapahtuma } from "src/types/event-types";


//Tässä siis yhdistettynä events, forms, participants
//Used by fetchAdminData, in localdev mode sets the displayed data as these
export const newEvents: Tapahtuma[] = [
  {
    id: "00000001",
    name: "Iso tapahtuma",
    owner: "admin",
    description: "mennään yhdessä Tapahtumapaikalle",
    place: "Tapahtumapaikka",
    startDate: "2024-09-30T00:00:00.000Z",
    endDate: "2024-09-30T00:00:00.000Z",
    maxParticipants: 20,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "01",
        eventId: "00000001",
        fields: [
          { 
            order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: []
          },
          {
            order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: []
          },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 3, label: "", type: "textarea", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 4, label: "Templatearvo jotta header näkyy", type: "header", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 5, label: "Templatearvo jotta div näkyy", type: "div", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 6, label: "Tiedän mikä on lomake", type: "checkbox", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 7, label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"], type: "radio", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-01-1",
            formId: "01",
            name: "Seppo Sähkömies",
            userEmail: "Sahkopostiosoite@sahkoposti.sahko",
            hasAttended: false,
            answers: [
              { order: 0, value: "Seppo Sähkömies", subFields: [] },
              { order: 1, value: "Sähköposti", subFields: [] },
              { order: 2, value: "Säpsin ja sähkötän", subFields: [] },
              { order: 3, value: "", subFields: [] },
              { order: 4, value: "Tiedän mikä on lomake", subFields: [] },
              { order: 5, value: "ykkösvalinta", subFields: [] }
            ]
          },
          {
            id: "participant-01-2",
            formId: "01",
            name: "Seppo Sihimies",
            userEmail: "Sahkopostiosoite@sihiposti.sihi",
            hasAttended: false,
            answers: [
              { order: 0, value: "Seppo Sihimies", subFields: [] },
              { order: 1, value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
              { order: 2, value: "Sumplin ja sihisen", subFields: [] },
              { order: 3, value: "", subFields: [] },
              { order: 4, value: "Tiedän mikä on lomake", subFields: [] },
              { order: 5, value: "Kakkosvalinta", subFields: [] }
            ]
          },
          {
            id: "participant-01-3",
            formId: "01",
            name: "Seppo Suhimies",
            userEmail: "Sahkopostiosoite@suhiposti.suhi",
            hasAttended: false,
            answers: [
              { order: 0, value: "Seppo Suhimies", subFields: [] },
              { order: 1, value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
              { order: 2, value: "Suhmuroin ja suhisen", subFields: [] },
              { order: 3, value: "", subFields: [] },
              { order: 4, value: "Tiedän mikä on lomake", subFields: [] },
              { order: 5, value: "Kolmosvalinta", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000002",
    name: "Pikkutapahtuma",
    owner: "admin",
    description: "Mennään yhdessä Tapahtumapaikka2",
    place: "Tapahtuma2",
    startDate: "2024-10-02T00:00:00.000Z",
    endDate: "2024-10-02T00:00:00.000Z",
    maxParticipants: 15,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "02",
        eventId: "00000002",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-02-1",
            formId: "02",
            name: "Test User for form 02",
            userEmail: "test+02@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 02", subFields: [] },
              { order: 1, value: "test+02@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000003",
    name: "Groups&OpensTesti",
    owner: "admin",
    description: "Avautuvia kenttiä, ryhmittelyjä",
    place: "Ilmo0.8",
    startDate: "2024-10-02T00:00:00.000Z",
    endDate: "2024-10-02T00:00:00.000Z",
    maxParticipants: 100,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:58:00.000Z",
    updatedAt: "2024-09-28T16:58:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "03",
        eventId: "00000003",

      fields: [
        {
          order: 0,
          label: "Nimi",
          type: "name",
          groupNumber: null,
          groupedTo: [],
          validators: ["required"],
          subFields: []
        },
        {
          order: 1,
          label: "Sähköpostiosoite",
          type: "email",
          groupNumber: null,
          groupedTo: [],
          validators: ["email"],
          subFields: []
        },
        {
          order: 2,
          label: "Ykköskenttä ryhmässä 1",
          type: "input",
          groupNumber: 1,
          groupedTo: ["state.fields.2"],
          validators: [],
          subFields: [
            {
              order: 1,
              label: "2.1",
              type: "input",
              groupNumber: 2,
              groupedTo: ["state.fields.2.subFields.0"],
              validators: [],
              opens: false
            }
          ]
        },
        {
          order: 3,
          label: "Kakkoskenttä ryhmässä 1",
          type: "input",
          groupNumber: 1,
          groupedTo: ["state.fields.3"],
          validators: [],
          subFields: [
            {
              order: 1,
              label: "3.1",
              type: "input",
              groupNumber: 2,
              groupedTo: ["state.fields.3.subFields.0"],
              validators: [],
              opens: false
            }
          ]
        },
        {
          order: 4,
          label: "Kolmoskenttä ryhmässä 1",
          type: "input",
          groupNumber: 1,
          groupedTo: ["state.fields.4"],
          validators: [],
          subFields: [
            {
              order: 1,
              label: "4.1",
              type: "input",
              groupNumber: 2,
              groupedTo: ["state.fields.4.subFields.0"],
              validators: [],
              opens: false
            }
          ]
        }
      ],
      participants: [
        {
          id: "participant-03-1",
          formId: "03",
          name: "Test User for form 03",
          userEmail: "test+03@example.com",
          hasAttended: false,
          answers: [
            { order: 0, value: "Test User for form 03", subFields: [] },
            { order: 1, value: "test+03@example.com", subFields: [] },
            { order: 2, value: "Terveiset", subFields: [] }
          ]
        }
      ]
      }
    ]
  }
];

export const upcomingEvents: Tapahtuma[] = [
  {
    id: "00000004",
    name: "Iso tapahtuma 2",
    owner: "admin",
    description: "mennään yhdessä Tapahtumapaikalle",
    place: "Tapahtumapaikka",
    startDate: "2025-09-30T16:00:00.000Z",
    endDate: "2025-09-30T18:00:00.000Z",
    maxParticipants: 20,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "01",
        eventId: "00000004",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 3, label: "", type: "textarea", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 4, label: "Templatearvo jotta header näkyy", type: "header", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 5, label: "Templatearvo jotta div näkyy", type: "div", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 6, label: "", type: "checkbox", groupNumber: null, groupedTo: [], validators: [], subFields: [] },
          { order: 7, label: ["Valitse vaihtoehtosi", "ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"], type: "radio", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-01-up-1",
            formId: "01",
            name: "Test User for form 01 upcoming",
            userEmail: "test+01up@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 01 upcoming", subFields: [] },
              { order: 1, value: "test+01up@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] },
              { order: 3, value: "", subFields: [] },
              { order: 4, value: "Tiedän mikä on lomake", subFields: [] },
              { order: 5, value: "ykkösvalinta", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000005",
    name: "Pikkutapahtuma 2",
    owner: "admin",
    description: "Mennään yhdessä Tapahtumapaikka2",
    place: "Tapahtuma2",
    startDate: "2025-10-30T16:00:00.000Z",
    endDate: "2025-10-30T18:00:00.000Z",
    maxParticipants: 15,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "02",
        eventId: "00000005",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-02-up-1",
            formId: "02",
            name: "Test User for form 02 upcoming",
            userEmail: "test+02up@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 02 upcoming", subFields: [] },
              { order: 1, value: "test+02up@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000012",
    name: "Tupahtuma",
    owner: "admin",
    description: "Mennään yhdessä Tupahtumapaikka2",
    place: "Tupahtuma2",
    startDate: "2025-11-30T16:00:00.000Z",
    endDate: "2025-11-30T18:00:00.000Z",
    maxParticipants: 15,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "02",
        eventId: "00000005",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-02-up-1",
            formId: "02",
            name: "Test User for form 02 upcoming",
            userEmail: "test+02up@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 02 upcoming", subFields: [] },
              { order: 1, value: "test+02up@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000007",
    name: "ATK-YTP",
    owner: "admin",
    description: "yhteistoimintaa yhdessä",
    place: "joku kiva kaupunki",
    startDate: "2025-12-30T16:00:00.000Z",
    endDate: "2025-12-30T18:00:00.000Z",
    maxParticipants: 100,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "02",
        eventId: "00000005",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-02-up-1",
            formId: "02",
            name: "Test User for form 02 upcoming",
            userEmail: "test+02up@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 02 upcoming", subFields: [] },
              { order: 1, value: "test+02up@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  },

];

export const pastEvents: Tapahtuma[] = [
  {
    id: "10101010",
    name: "Kesäafterit",
    owner: "admin",
    description: "mennään yhdessä kesään",
    place: "kesänummet",
    startDate: "2024-05-10T00:00:00.000Z",
    endDate: "2024-05-10T00:00:00.000Z",
    maxParticipants: 15,
    signupStarts: "2024-04-28T16:57:00.000Z",
    signupEnds: "2024-04-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-04-28T16:57:00.000Z",
    updatedAt: "2024-04-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "10101010",
        eventId: "10101010",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-10101010-1",
            formId: "10101010",
            name: "Test User for form 10101010",
            userEmail: "test+10101010@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 10101010", subFields: [] },
              { order: 1, value: "test+10101010@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "10101011",
    name: "Bali-excursio",
    owner: "admin",
    description: "Rannalle, jee jee",
    place: "Bali",
    startDate: "2024-05-11T00:00:00.000Z",
    endDate: "2024-05-11T00:00:00.000Z",
    maxParticipants: 69,
    signupStarts: "2024-04-28T16:57:00.000Z",
    signupEnds: "2024-04-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-04-28T16:57:00.000Z",
    updatedAt: "2024-04-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "10101011",
        eventId: "10101011",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-10101011-1",
            formId: "10101011",
            name: "Test User for form 10101011",
            userEmail: "test+10101011@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 10101011", subFields: [] },
              { order: 1, value: "test+10101011@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "10101012",
    name: "Virkistäytyminen",
    owner: "admin",
    description: "ulkopiirin ja sisäpiirin virkistäytymistoiminta",
    place: "joku kiva paikka",
    startDate: "2024-05-12T00:00:00.000Z",
    endDate: "2024-05-12T00:00:00.000Z",
    maxParticipants: 100,
    signupStarts: "2024-04-28T16:57:00.000Z",
    signupEnds: "2024-04-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-04-28T16:57:00.000Z",
    updatedAt: "2024-04-28T16:57:00.000Z",
    hideParticipantNames: false,
    forms: [
      {
        id: "10101012",
        eventId: "10101012",
        fields: [
          { order: 0, label: "Nimi", type: "name", groupNumber: null, groupedTo: [], validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostiosoite", type: "email", groupNumber: null, groupedTo: [], validators: ["email"], subFields: [] },
          { order: 2, label: "Terveiset järjestäjälle", type: "input", groupNumber: null, groupedTo: [], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-10101012-1",
            formId: "10101012",
            name: "Test User for form 10101012",
            userEmail: "test+10101012@example.com",
            hasAttended: false,
            answers: [
              { order: 0, value: "Test User for form 10101012", subFields: [] },
              { order: 1, value: "test+10101012@example.com", subFields: [] },
              { order: 2, value: "Terveiset", subFields: [] }
            ]
          }
        ]
      }
    ]
  }
];

//Tällaista rakennetta ei tule backendilta
export const TestiListat = {
    newEvents,
    upcomingEvents,
    pastEvents
};
