

type CheckIfDateFullFn = (
    refs: React.RefObject<HTMLInputElement | null>[],
    dateContainerRef: React.RefObject<HTMLInputElement | null>,
) => void;

type CheckIfTimeFullFn = (
    refs: React.RefObject<HTMLInputElement | null>[],
    timeContainerRef: React.RefObject<HTMLInputElement | null>,
) => void;

//Note, this celltemplate is also in checkIfFull.ts
const cellTemplate = [2, 2, 4, 2, 2];

//This function checks if all inputs of a group have been filled with values
// Used for triggering UI styling elements upon date input completion
export const checkIfDateFull: CheckIfDateFullFn = (refs, dateContainerRef) => {
    for (let i = 0; i < 3; i++) {
        const value = refs[i].current?.value;
        if (value?.length !== cellTemplate[i]) {
            //reset the container if full
            dateContainerRef.current && (dateContainerRef.current.className = "date-input-container")
            return false;
        }
    }
    //advance here if all of the iterated refs are full
    dateContainerRef.current && (dateContainerRef.current.className = "date-input-container inputsfull")
}

export const checkIfTimeFull: CheckIfTimeFullFn = (refs, timeContainerRef) => {
    for (let i = 3; i < 5; i++) {
        const value = refs[i].current?.value;
        if (value?.length !== cellTemplate[i]) {
            timeContainerRef.current && (timeContainerRef.current.className = "time-input-container")
            return false;
        }
    }
    timeContainerRef.current && (timeContainerRef.current.className = "time-input-container inputsfull")
}