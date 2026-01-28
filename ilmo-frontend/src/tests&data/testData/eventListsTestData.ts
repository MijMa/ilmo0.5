import { tapahtuma } from "src/types/event-types";


//Tässä siis yhdistettynä events, forms, participants
export const newEvents: tapahtuma[] = [
  {
    id: "00000001",
    name: "Tapahtuma",
    owner: "admin",
    description: "mennään yhdessä Tapahtumapaikalle",
    place: "Tapahtumapaikka",
    startDate: "2024-09-30T00:00:00.000Z",
    endDate: "2024-09-30T00:00:00.000Z",
    minParticipants: 9,
    maxParticipants: 20,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "01",
        eventId: "00000001",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "Vastauskenttä", type: "input", value: "namehere", validators: [], subFields: [] },
          { order: 3, label: "Ison syötekentän otsikkoteksti", type: "textarea", value: "", validators: [], subFields: [] },
          { order: 4, label: "Irtonaisen otsikon teksti", type: "header", value: "Templatearvo jotta header näkyy", validators: [], subFields: [] },
          { order: 5, label: "Irtonaisen tekstielementin teksti", type: "div", value: "Templatearvo jotta div näkyy", validators: [], subFields: [] },
          { order: 6, label: "Valintaruudun otsikkoteksti", type: "checkbox", value: "Tiedän mikä on lomake", validators: [], subFields: [] },
          { order: 7, label: "Monivalinta-elementti", type: "radio", value: ["ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-01-1",
            formId: "01",
            name: "Seppo Sähkömies",
            userEmail: "Sahkopostiosoite@sahkoposti.sahko",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Seppo Sähkömies", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "Sahkopostiosoite@sahkoposti.sahko", subFields: [] },
              { order: 2, label: "Vastauskenttä", value: "Säpsin ja sähkötän", subFields: [] },
              { order: 3, label: "Ison syötekentän otsikkoteksti", value: "", subFields: [] },
              { order: 4, label: "Irtonaisen otsikon teksti", value: "Templatearvo jotta header näkyy", subFields: [] },
              { order: 5, label: "Irtonaisen tekstielementin teksti", value: "Templatearvo jotta div näkyy", subFields: [] },
              { order: 6, label: "Valintaruudun otsikkoteksti", value: "Tiedän mikä on lomake", subFields: [] },
              { order: 7, label: "Monivalinta-elementti", value: "ykkösvalinta", subFields: [] }
            ]
          },
          {
            id: "participant-01-2",
            formId: "01",
            name: "Seppo Sihimies",
            userEmail: "Sahkopostiosoite@sihiposti.sihi",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Seppo Sihimies", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "Sahkopostiosoite@sihiposti.sihi", subFields: [] },
              { order: 2, label: "Vastauskenttä", value: "Sumplin ja sihisen", subFields: [] },
              { order: 3, label: "Ison syötekentän otsikkoteksti", value: "", subFields: [] },
              { order: 4, label: "Irtonaisen otsikon teksti", value: "Templatearvo jotta header näkyy", subFields: [] },
              { order: 5, label: "Irtonaisen tekstielementin teksti", value: "Templatearvo jotta div näkyy", subFields: [] },
              { order: 6, label: "Valintaruudun otsikkoteksti", value: "Tiedän mikä on lomake", subFields: [] },
              { order: 7, label: "Monivalinta-elementti", value: "Kakkosvalinta", subFields: [] }

            ]
          },
          {
            id: "participant-01-3",
            formId: "01",
            name: "Seppo Suhimies",
            userEmail: "Sahkopostiosoite@suhiposti.suhi",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Seppo Suhimies", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "Sahkopostiosoite@suhiposti.suhi", subFields: [] },
              { order: 2, label: "Vastauskenttä", value: "Suhmuroin ja suhisen", subFields: [] },
              { order: 3, label: "Ison syötekentän otsikkoteksti", value: "", subFields: [] },
              { order: 4, label: "Irtonaisen otsikon teksti", value: "Templatearvo jotta header näkyy", subFields: [] },
              { order: 5, label: "Irtonaisen tekstielementin teksti", value: "Templatearvo jotta div näkyy", subFields: [] },
              { order: 6, label: "Valintaruudun otsikkoteksti", value: "Tiedän mikä on lomake", subFields: [] },
              { order: 7, label: "Monivalinta-elementti", value: "Kolmosvalinta", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000002",
    name: "Tapahtuma2",
    owner: "admin",
    description: "Mennään yhdessä Tapahtumapaikka2",
    place: "Tapahtuma2",
    startDate: "2024-10-02T00:00:00.000Z",
    endDate: "2024-10-02T00:00:00.000Z",
    minParticipants: 10,
    maxParticipants: 15,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "02",
        eventId: "00000002",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäF2", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-02-1",
            formId: "02",
            name: "Test User for form 02",
            userEmail: "test+02@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 02", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+02@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäF2", value: "namehere", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000003",
    name: "ATK-YTP",
    owner: "admin",
    description: "yhteistoimintaa yhdessä",
    place: "joku kiva kaupunki",
    startDate: "2024-10-02T00:00:00.000Z",
    endDate: "2024-10-02T00:00:00.000Z",
    minParticipants: 100,
    maxParticipants: 100,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "03",
        eventId: "00000003",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäF3", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-03-1",
            formId: "03",
            name: "Test User for form 03",
            userEmail: "test+03@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 03", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+03@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäF3", value: "namehere", subFields: [] }
            ]
          }
        ]
      }
    ]
  }
];

export const upcomingEvents: tapahtuma[] = [
  {
    id: "00000001",
    name: "Tapahtuma",
    owner: "admin",
    description: "mennään yhdessä Tapahtumapaikalle",
    place: "Tapahtumapaikka",
    startDate: "2025-09-30T16:00:00.000Z",
    endDate: "2025-09-30T18:00:00.000Z",
    minParticipants: 9,
    maxParticipants: 20,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "01",
        eventId: "00000001",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "Vastauskenttä", type: "input", value: "namehere", validators: [], subFields: [] },
          { order: 3, label: "Ison syötekentän otsikkoteksti", type: "textarea", value: "", validators: [], subFields: [] },
          { order: 4, label: "Irtonaisen otsikon teksti", type: "header", value: "Templatearvo jotta header näkyy", validators: [], subFields: [] },
          { order: 5, label: "Irtonaisen tekstielementin teksti", type: "div", value: "Templatearvo jotta div näkyy", validators: [], subFields: [] },
          { order: 6, label: "Valintaruudun otsikkoteksti", type: "checkbox", value: "", validators: [], subFields: [] },
          { order: 7, label: "Monivalinta-elementti", type: "radio", value: ["ykkösvalinta", "Kakkosvalinta", "Kolmosvalinta"], validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-01-up-1",
            formId: "01",
            name: "Test User for form 01 upcoming",
            userEmail: "test+01up@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 01 upcoming", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+01up@example.com", subFields: [] },
              { order: 2, label: "Vastauskenttä", value: "namehere", subFields: [] },
              { order: 3, label: "Ison syötekentän otsikkoteksti", value: "", subFields: [] },
              { order: 4, label: "Irtonaisen otsikon teksti", value: "Templatearvo jotta header näkyy", subFields: [] },
              { order: 5, label: "Irtonaisen tekstielementin teksti", value: "Templatearvo jotta div näkyy", subFields: [] },
              { order: 6, label: "Valintaruudun otsikkoteksti", value: "Tiedän mikä on lomake", subFields: [] },
              { order: 7, label: "Monivalinta-elementti", value: "ykkösvalinta", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000002",
    name: "Tapahtuma2",
    owner: "admin",
    description: "Mennään yhdessä Tapahtumapaikka2",
    place: "Tapahtuma2",
    startDate: "2025-10-30T16:00:00.000Z",
    endDate: "2025-10-30T18:00:00.000Z",
    minParticipants: 10,
    maxParticipants: 15,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "02",
        eventId: "00000002",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäF2", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-02-up-1",
            formId: "02",
            name: "Test User for form 02 upcoming",
            userEmail: "test+02up@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 02 upcoming", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+02up@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäF2", value: "namehere", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000012",
    name: "Tupahtuma2",
    owner: "admin",
    description: "Mennään yhdessä Tupahtumapaikka2",
    place: "Tupahtuma2",
    startDate: "2025-11-30T16:00:00.000Z",
    endDate: "2025-11-30T18:00:00.000Z",
    minParticipants: 10,
    maxParticipants: 15,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "12",
        eventId: "00000012",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "Typahtuma", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-12-up-1",
            formId: "12",
            name: "Test User for form 12 upcoming",
            userEmail: "test+12@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 12 upcoming", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+12@example.com", subFields: [] },
              { order: 2, label: "Typahtuma", value: "namehere", subFields: [] }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "00000003",
    name: "ATK-YTP",
    owner: "admin",
    description: "yhteistoimintaa yhdessä",
    place: "joku kiva kaupunki",
    startDate: "2025-12-30T16:00:00.000Z",
    endDate: "2025-12-30T18:00:00.000Z",
    minParticipants: 100,
    maxParticipants: 100,
    signupStarts: "2024-09-28T16:57:00.000Z",
    signupEnds: "2024-09-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-09-28T16:57:00.000Z",
    updatedAt: "2024-09-28T16:57:00.000Z",
    forms: [
      {
        id: "03",
        eventId: "00000003",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäYTP", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-03-up-1",
            formId: "03",
            name: "Test User for form 03 upcoming",
            userEmail: "test+03up@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 03 upcoming", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+03up@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäYTP", value: "namehere", subFields: [] }
            ]
          }
        ]
      }
    ]
  }
];

export const pastEvents: tapahtuma[] = [
  {
    id: "10101010",
    name: "Kesäafterit",
    owner: "admin",
    description: "mennään yhdessä kesään",
    place: "kesänummet",
    startDate: "2024-05-10T00:00:00.000Z",
    endDate: "2024-05-10T00:00:00.000Z",
    minParticipants: 14,
    maxParticipants: 15,
    signupStarts: "2024-04-28T16:57:00.000Z",
    signupEnds: "2024-04-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-04-28T16:57:00.000Z",
    updatedAt: "2024-04-28T16:57:00.000Z",
    forms: [
      {
        id: "10101010",
        eventId: "10101010",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäKesäafterit", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-10101010-1",
            formId: "10101010",
            name: "Test User for form 10101010",
            userEmail: "test+10101010@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 10101010", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+10101010@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäKesäafterit", value: "namehere", subFields: [] }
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
    minParticipants: 69,
    maxParticipants: 69,
    signupStarts: "2024-04-28T16:57:00.000Z",
    signupEnds: "2024-04-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-04-28T16:57:00.000Z",
    updatedAt: "2024-04-28T16:57:00.000Z",
    forms: [
      {
        id: "10101011",
        eventId: "10101011",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäBali-excursio", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-10101011-1",
            formId: "10101011",
            name: "Test User for form 10101011",
            userEmail: "test+10101011@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 10101011", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+10101011@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäBali-excursio", value: "namehere", subFields: [] }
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
    minParticipants: 0,
    maxParticipants: 100,
    signupStarts: "2024-04-28T16:57:00.000Z",
    signupEnds: "2024-04-28T16:57:00.000Z",
    price: 0,
    // metaData: {},
    createdAt: "2024-04-28T16:57:00.000Z",
    updatedAt: "2024-04-28T16:57:00.000Z",
    forms: [
      {
        id: "10101012",
        eventId: "10101012",
        fields: [
          { order: 0, label: "Nimikentän label", type: "name", value: "Nimi", validators: ["required"], subFields: [] },
          { order: 1, label: "Sähköpostin kysymiskentän label", type: "email", value: "Sahkopostiosoite@sahkoposti.sahko", validators: ["required"], subFields: [] },
          { order: 2, label: "VastauskenttäVirkistäytyminen", type: "input", value: "namehere", validators: [], subFields: [] }
        ],
        participants: [
          {
            id: "participant-10101012-1",
            formId: "10101012",
            name: "Test User for form 10101012",
            userEmail: "test+10101012@example.com",
            answers: [
              { order: 0, label: "Nimikentän label", value: "Test User for form 10101012", subFields: [] },
              { order: 1, label: "Sähköpostin kysymiskentän label", value: "test+10101012@example.com", subFields: [] },
              { order: 2, label: "VastauskenttäVirkistäytyminen", value: "namehere", subFields: [] }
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
