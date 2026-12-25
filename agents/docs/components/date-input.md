---
covers:
  - ilmo-frontend/src/components/eventcreation/eventCreationFields/adminInputs/AdminDateInput.tsx
  - ilmo-frontend/src/handlers/formHandlers/dateChangers.ts
  - ilmo-frontend/src/handlers/formHandlers/handleDateKeyDown.ts
  - ilmo-frontend/src/handlers/formHandlers/handleDatePaste.ts
  - ilmo-frontend/src/handlers/formHandlers/handleChangeEDate.ts
  - ilmo-frontend/src/utils/applyDatePartsToInputs.ts
  - ilmo-frontend/src/utils/createUTCDate.ts
  - ilmo-frontend/src/utils/dateToArray.ts
  - ilmo-frontend/src/utils/checkIfFull.ts
  - ilmo-frontend/src/utils/inputNormalization/dateInputNormalization/**
---

# Date input

`AdminDateInput` shows one date as five text fields in Helsinki time, while the event state holds it
as a UTC string. The fields are uncontrolled: code reads and writes them through refs.

`EventCreationFields` uses it for `startDate`, `endDate`, `signupStarts` and `signupEnds`. The
creation page and `EventView` render those fields.

| Field | Ref | Length |
|---|---|---|
| Päivä (day) | `refs[0]` | 2 |
| Kuukausi (month) | `refs[1]` | 2 |
| Vuosi (year) | `refs[2]` | 4 |
| Tunti (hour) | `refs[3]` | 2 |
| Minuutti (minute) | `refs[4]` | 2 |

## Showing a date

When the component mounts, `applyDatePartsToInputs` converts the UTC value to Helsinki time and
writes the parts into the fields. An empty or invalid value leaves them blank.

```tsx
useEffect(() => {
    applyDatePartsToInputs(String(value), refs);
    checkIfDateFull(refs, dateContainerRef);
    checkIfTimeFull(refs, timeContainerRef);
}, [])
```

`checkIfDateFull` and `checkIfTimeFull` style the date and time groups when all their fields are full.

## Entering a date

Every change and blur rebuilds the whole date from the five fields and stores it in state.

1. **Key press:** `handleDateKeyDown` allows digits, navigation keys and the select, copy, paste and
   cut shortcuts.
2. **Change:** the field's handler in `dateChangers.ts` normalizes the digits, rebuilds the date,
   writes the normalized digits to the field and may focus the next one.
3. **Blur:** `fillMissingZero` pads the field, rebuilds the date and stores it.

```ts
const res = normalizeDay(digits, lastvalue);
const newStateDate = createUTCDate(refs);
setState((prev) => ({...prev, [name]: newStateDate}));
inputRef.current!.value = res.value;
```

`createUTCDate` returns `""` while the date is incomplete:

```ts
if (Number(day) < 1 || Number(month) < 1 || year.length !== 4 || !hours || !minutes) {
    return "";
}
return localDateFromInput(year + '-' + month + '-' + day + 'T' + hours + ':' + minutes);
```

| Field | A single digit is padded and focus moves on | Full value |
|---|---|---|
| Day | 4–9 | 00 becomes 01, maximum 31 |
| Month | 2–9 | 00 becomes 01, maximum 12 |
| Year | never | at least 0001 |
| Hour | 3–9 | maximum 23 |
| Minute | 6–9 | maximum 59 |

**Paste:** `handleDatePaste` splits the text on non-digits, or by field lengths if it is all digits.
It fills the fields from the focused one onward and calls each field's change handler.

## Time zone conversion

State is UTC and the fields are Helsinki time, whatever the browser's time zone. Both conversions are
in `handleChangeEDate.ts`.

`utcToHel` (UTC to Helsinki) formats with an explicit time zone:

```ts
const helString = utcDate.toLocaleString("en-CA", {
    timeZone: "Europe/Helsinki",
    hour12: false,
});
return helString.replace(",", "").replace(" ", "T").slice(0, 16);
```

`localDateFromInput` (Helsinki to UTC) reads the typed time as if it were UTC, measures the Helsinki
offset at that moment and subtracts it:

```ts
const helLocal = new Date(Date.UTC(y, m - 1, d, hh, mm));
// format helLocal in Europe/Helsinki and parse it back into newTest
const finalOffset = newTest.getTime() - helLocal.getTime();
const finalTime = new Date(helLocal.getTime() - finalOffset);
return finalTime.toISOString();
```

The offset is +2 hours in winter and +3 in summer: `12:00` on 20.1.2027 is stored as
`2027-01-20T10:00:00.000Z`.

## Note: rewriting as a controlled input

The component could be fully rewritten as a controlled input. Each field would take its `value` from
React state instead of being read and written through refs.

```tsx
// parts = what the five fields currently show, held in React state
<input
    value={parts.day}
    onChange={(e) => updatePart("day", e.target.value)}
/>
```

- The half-typed text would live in the component's own state.
- A complete date would be converted with `localDateFromInput` and stored as UTC, as now.
- Paste could set all the parts at once, without creating input events by hand.
