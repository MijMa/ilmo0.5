import { tapahtuma } from "src/types/event-types";

//Used for storing and modifying the contents of the form that is being created by an admin
const event: tapahtuma = {
    id: null,
    name: "Testitapahtuma",
    owner: "Testiomistaja",
    description: "Uudet opiskelijat ovat saapuneet keskuuteemme ja tämähän tarkoittaa sitä, että on Pilttisitsien aika! Pilttisitsit on suunnattu ensisijaisesti ensimmäisen vuoden opiskelijoille, jotta he pääsisivät harjoittelemaan sitsaamisen jaloja taitoja \n\nHintaan sisältyy alku-, pää- ja jälkiruoka sekä yksi mieto ruokajuoma ja kolme shottia. Jos olet janoinen ja haluat lisäjuomia sitseille, OPM (eli oma(t) pullo(t) mukaan). Pukukoodi on smart casual. Sitseillä saatetaan järjestää rangaistuksia (esim. hauskoja kilpailuja tai esityksiä, joiden tarkoituksena ei ole häpäistä ketään) johtuen huonosta käytöksestä ja ilmoittautumisen yhteydessä kysytään suostumusta tähän",
    place: "Paikannimi",
    startDate: "2026-06-06T16:16:00.000Z",
    endDate: "2027-07-07T17:17:00.000Z",
    minParticipants: 6,
    maxParticipants: 7,
    signupStarts: "2026-05-05T15:15:00.000Z",
    signupEnds: "2027-04-04T14:14:00.000Z",
    price: 4.20,
    createdAt: "",
    updatedAt: "",
    forms: [],
}

export default event;