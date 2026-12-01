import { Osallistuja } from "../participant-types";


// Prev name NonObjectKeysOf
// export type FlatOsallistuja = {
//   [K in keyof Osallistuja]: Osallistuja[K] extends Array<any> ? 
//     K : 
//     Osallistuja[K] extends object ? never : K
// };

// }[keyof Osallistuja];

//Tyyppi joka ottaa kaikki Osallistujen propertyt yhdelle tasolle rekursiivisten funktioiden
//property traversalia varten, semi obsolete sillä clearParticipantValues ei kunnolla käytä sitä
//Masiinamielen koodia:
type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

type UnionToIntersection<U> =
  (U extends unknown ? (x: U) => void : never) extends
  (x: infer I) => void
    ? I
    : never;

type Flatten<T> = Prettify<
  UnionToIntersection<{
    [K in keyof T]: //For all property names of given type T
      T[K] extends readonly (infer U)[]
        ? U extends object
          ? { [P in K]: Array<any> } & Flatten<U>
          : { [P in K]: T[K] }
        : T[K] extends object
          ? Flatten<T[K]>
          : { [P in K]: T[K] }
  }[keyof T]>
>;

export type FlatOsallistuja = Flatten<Osallistuja>;