import { EventBaseTypes } from "../validation/event.schema.js";
import { mailConfig } from "./mailConfig.js";
import type { Event } from "../generated/prisma/client.js";

const senderName = mailConfig.senderName;
const senderAddress = mailConfig.senderAddress;

export const mails = {
    signedUp(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "endDate" | "place" | "price">) {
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
    signedUpAsReserve(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "place" | "price">, reservePosition: number) {
        return {
            from: senderAddress,
            to: email,
            subject: "Olet ilmoittautunut varasijalle tapahtumaan " + tapahtuma.name,
            text: "Olet ilmoittautunut varasijalle tapahtumaan " + tapahtuma.name + ".\n" +
                "Olet varasijalla " + reservePosition + ".\n" +
                "Jos sinulle vapautuu paikka, saat siitä tiedon sähköpostilla.\n\n" +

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
    signUpCancelled(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "place">) {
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
    // Sent when an admin lowers max participants and the sign-up no longer fits
    signUpCancelledMaxLowered(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "place">) {
        return {
            from: senderAddress,
            to: email,
            subject: "Ilmoittautumisesi on peruttu tapahtumaan " + tapahtuma.name,
            text: "Tapahtuman " + tapahtuma.name + " osallistujamäärää on pienennetty, " +
                "joten ilmoittautumisesi on peruttu.\n\n" +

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
    movedFromReserve(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "place" | "price">) {
        return {
            from: senderAddress,
            to: email,
            subject: "Olet saanut paikan tapahtumaan " + tapahtuma.name,
            text: "Tapahtumaan " + tapahtuma.name + " on vapautunut paikka, " +
                "Sinut on siirretty varasijalta osallistujaksi.\n\n" +

                "Ilmoittautujan tiedot:\n" +
                "Nimi: " + name + "\n" +
                "Sähköposti: " + email + "\n\n" +

                "Tapahtuman tiedot:\n" +
                "Aika: " + tapahtuma.startDate + "\n" +
                "Paikka: " + tapahtuma.place + "\n" +
                "Hinta: " + tapahtuma.price + "\n\n" +

                "Tämä on automaattinen viesti lähettäjältä " +
                senderName + " eikä siihen voi vastata",
        };
    },
    movedToReserve(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "place">) {
        return {
            from: senderAddress,
            to: email,
            subject: "Ilmoittautumisesi on muutettu varasijaksi: " + tapahtuma.name,
            text: "Tapahtuman " + tapahtuma.name + " osallistujamäärä on muuttunut, " +
                "ilmoittautumisesi on muutettu varasijaksi.\n\n" +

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
    signedUpFormDeleted(name: string, email: string, tapahtuma: Pick<Event, "name" | "startDate" | "place">) {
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
    accountAddedFor(email: string) {
        return {
            from: senderAddress,
            to: email,
            subject: "Sinulle on luotu käyttäjätili",
            text: "Sinulle on luotu käyttäjätili.\n\n" +

                "Käyttäjätunnus: " + email + "\n" +
                "Kirjaudu sisään osoitteessa: " + mailConfig.loginURL + "\n\n" +

                "Tämä on automaattinen viesti lähettäjältä " +
                senderName + " eikä siihen voi vastata",
        };
    },
    accountDeletedFor(email: string) {
        return {
            from: senderAddress,
            to: email,
            subject: "Käyttäjätilisi on poistettu",
            text: "Käyttäjätilisi on poistettu.\n\n" +

                "Poistettu käyttäjätunnus: " + email + "\n\n" +

                "Jos et pyytänyt käyttäjätilisi poistamista, ota yhteyttä " +
                senderName + ".\n\n" +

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