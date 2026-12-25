import { prisma } from "../lib/initprisma.js";
import { Prisma } from "../generated/prisma/client.js";
import { menneetTapahtumat, tulevatTapahtumat, uusimmatTapahtumat } from "./testData/eventdata.js";
import { kaikkiTestilomakkeet } from "./testData/formdata.js";
import { kaikkiosallistujat } from "./testData/participantdata.js";

const toDate = (iso?: string | null) => (iso ? new Date(iso) : null); //ISO string or null to Date

//Fills the database with the test data in ./testData. Called on every server start with SEED_MODE
//(its default is in envconfig/config.ts):
//- "off": does nothing
//- "if-empty": seeds only when the database has no events
//- "reset": deletes every event (their forms and participants go with them) and seeds again.
//  Refused when ENVIRONMENT is "production".
//Every seeded event is owned by ownerId (the superadmin's SuperTokens id).
export const seedDatabase = async (mode: string | undefined, ownerId: string) => {
  if (mode === undefined || mode === "off") return;
  if (mode !== "if-empty" && mode !== "reset") {
    console.warn(`Seed: unknown SEED_MODE "${mode}", nothing was seeded`);
    return;
  }
  if (mode === "if-empty" && (await prisma.event.count()) > 0) {
    console.log("Seed: the database already has events, nothing was seeded");
    return;
  }

  const tapahtumat = uusimmatTapahtumat.concat(tulevatTapahtumat, menneetTapahtumat);

  //One transaction, so a failed seed leaves the database as it was
  await prisma.$transaction(async (tx) => {
    if (mode === "reset") await tx.event.deleteMany();

    //Creates each event with its forms (matched by eventId) and their participants (by formId)
    for (const tapahtuma of tapahtumat) {
      const lomakkeet = kaikkiTestilomakkeet.filter(lomake => lomake.eventId === tapahtuma.id);
      await tx.event.create({
        data: {
          name: tapahtuma.name,
          owner: ownerId,
          description: tapahtuma.description,
          place: tapahtuma.place,
          maxParticipants: tapahtuma.maxParticipants,
          maxReserveParticipants: tapahtuma.maxReserveParticipants,
          price: tapahtuma.price,
          startDate: new Date(tapahtuma.startDate),
          endDate: new Date(tapahtuma.endDate),
          signupStarts: toDate(tapahtuma.signupStarts),
          signupEnds: toDate(tapahtuma.signupEnds),
          createdAt: new Date(tapahtuma.createdAt),
          updatedAt: new Date(tapahtuma.updatedAt),
          bannerImgURL: tapahtuma.bannerImgURL,
          hideParticipantNames: tapahtuma.hideParticipantNames,
          forms: {
            create: lomakkeet.map(lomake => ({
              fields: lomake.fields as Prisma.InputJsonValue,
              participants: {
                //Sign-up order 1…N as listed; the sign-up service sets it for real sign-ups
                create: kaikkiosallistujat
                  .filter(osallistuja => osallistuja.formId === lomake.id)
                  .map((osallistuja, i) => ({
                    name: osallistuja.name,
                    userEmail: osallistuja.userEmail,
                    hasAttended: osallistuja.hasAttended,
                    answers: osallistuja.answers as Prisma.InputJsonValue,
                    order: i + 1,
                    createdAt: toDate(osallistuja.createdAt) ?? undefined, //Unset: seeding time
                  })),
              },
            })),
          },
        },
      });
    }
  }, { timeout: 20_000 });

  console.log(`Seed: created ${tapahtumat.length} test events (SEED_MODE "${mode}")`);
};
