import { EventBaseTypes } from "../validation/event.schema.js";
import { mailConfig } from "./mailConfig.js";

const senderName = mailConfig.senderName;
const senderAddress = mailConfig.senderAddress;

export const mails = {
    signedUp(name: string, email: string, tapahtuma: EventBaseTypes) {
        return {
            from: senderAddress,
            to: email,
            subject: "Olet ilmoittautunut tapahtumaan " + tapahtuma.name,
            text: "Olet ilmoittautunut tapahtumaan " + tapahtuma.name + "\n\n" +

                "Ilmoittautujan tiedot:\n" +
                "Nimi: " + name + "\n" +
                "Sähköposti: " + email + "\n\n" +

                "Tapahtuman tiedot:\n" +
                "Aika: " + tapahtuma.startDate + "\n" +
                "Paikka: " + tapahtuma.place + "\n" +
                "Hinta: " + tapahtuma.price + "\n\n" +

                "Tämä on automaattinen vahvistusviesti lähettäjältä " +
                senderName + " eikä siihen voi vastata",
        };
    },  
    signUpCancelled(name: string, email: string, tapahtuma: EventBaseTypes) {
        return {
            from: senderAddress,
            to: email,
            subject: "Ilmoittautumisesi on peruttu tapahtumaan " + tapahtuma.name,
            text: "Ilmoittautumisesi tapahtumaan " + tapahtuma.name + " on peruttu.\n\n" +

                "Ilmoittautujan tiedot:\n" +
                "Nimi: " + name + "\n" +
                "Sähköposti: " + email + "\n\n" +

                "Tapahtuman tiedot:\n" +
                "Aika: " + tapahtuma.startDate + "\n" +
                "Paikka: " + tapahtuma.place + "\n\n" +

                "Tämä on automaattinen viesti lähettäjältä " +
                senderName + " eikä siihen voi vastata",
        };
    },

    signedUpFormDeleted(name: string, email: string, tapahtuma: EventBaseTypes) {
        return {
            from: senderAddress,
            to: email,
            subject: "Ilmoittautumislomake on poistettu: " + tapahtuma.name,
            text: "Tapahtuman " + tapahtuma.name + " ilmoittautumislomake on poistettu, " +
                "joten ilmoittautumisesi ei ole enää voimassa.\n\n" +

                "Ilmoittautujan tiedot:\n" +
                "Nimi: " + name + "\n" +
                "Sähköposti: " + email + "\n\n" +

                "Tapahtuman tiedot:\n" +
                "Aika: " + tapahtuma.startDate + "\n" +
                "Paikka: " + tapahtuma.place + "\n\n" +

                "Tämä on automaattinen viesti lähettäjältä " +
                senderName + " eikä siihen voi vastata",
        };
    },
    accountAddedFor(username: string, email: string) {
        return {
            from: senderAddress,
            to: email,
            subject: "Sinulle on luotu käyttäjätili",
            text: "Sinulle on luotu käyttäjätili.\n\n" +

                "Käyttäjätunnus: " + username + "\n" +
                "Kirjaudu sisään osoitteessa: " + mailConfig.loginURL + "\n\n" +

                "Tämä on automaattinen viesti lähettäjältä " +
                senderName + " eikä siihen voi vastata",
        };
    },
    // passwordReset(email: string, resetUrl: string) {
    //     return {
    //         from: senderAddress,
    //         to: email,
    //         subject: "Salasanan palautus",
    //         text: "Olet pyytänyt salasanasi palauttamista.\n\n" +
    //             "Voit asettaa uuden salasanan tästä linkistä: " + resetUrl + "\n\n" +
    //             "Jos et pyytänyt salasanan palautusta, voit jättää tämän viestin huomiotta.\n\n" +

    //             "Tämä on automaattinen viesti lähettäjältä " +
    //             senderName + " eikä siihen voi vastata",
    //     };
    // },
}