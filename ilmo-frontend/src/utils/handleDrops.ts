import { ilmoittautumislomake } from "src/types/form-types";

type handleSideDropType = (
    index: number,
    draggedIndex: number | undefined,
    reorderFields: ([]: ilmoittautumislomake["fields"]) => void,
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    setZindex: React.Dispatch<React.SetStateAction<number>>,
    handleBlur: (event: FocusEvent) => void,
) => void;

type handleDropType = (
    index: number,
    draggedIndex: number | undefined,
    reorderFields: ([]: ilmoittautumislomake["fields"]) => void,
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    setZindex: React.Dispatch<React.SetStateAction<number>>,
    handleBlur: (event: FocusEvent) => void,
) => void;


const handleUpperDrop: handleSideDropType = (
    index,
    draggedIndex,
    reorderFields,
    state,
    setState,
    setZIndex,
    handleBlur,
) => {
    if (!draggedIndex) return;

    const copyState = window.structuredClone(state);

    const draggedFrom = draggedIndex;
    const draggedTo = index;
    let storeElem = state.fields[draggedIndex];

    copyState.fields.splice(draggedTo, 0, storeElem); //Before target element
    if (draggedFrom >= draggedTo) copyState.fields.splice(draggedFrom + 1, 1); //if movin on itself, remove moved original self
    else copyState.fields.splice(draggedFrom, 1);

    console.log("reorder: ", copyState.fields);

    reorderFields(copyState.fields);
    setState(copyState);
    setZIndex(-1);
    window.removeEventListener("blur", handleBlur);
}

//This breaks apart from the pattern since it's old code. It does not use reorderFields
    //Still gonna leave it here lol
const handleDrop: handleDropType = (
    index,
    draggedIndex,
    reorderFields,
    state,
    setState,
    setZIndex,
    handleBlur,
) => {
    const draggedobj = state.fields[draggedIndex!];
    const elemToSwap = state.fields[index];

    const newFields = [...state.fields];
    newFields[index] = {...draggedobj, order: elemToSwap.order};
    newFields[draggedIndex!] = {...elemToSwap, order: draggedobj.order};
    setState({
        ...state,
        fields: newFields
    })
    setZIndex(-1);
    window.removeEventListener("blur", handleBlur);
}

const handleBottomDrop: handleSideDropType = (
    index,
    draggedIndex,
    reorderFields,
    state,
    setState,
    setZIndex,
    handleBlur,
) => {
    if (!draggedIndex) return;

    const copyState = window.structuredClone(state);

    const draggedFrom = draggedIndex;
    const draggedTo = index;
    let storeElem = state.fields[draggedIndex];

    copyState.fields.splice(draggedTo + 1, 0, storeElem); //Below, after element

    if (draggedFrom > draggedTo) {
        copyState.fields.splice(draggedFrom + 1, 1)
    } else copyState.fields.splice(draggedFrom, 1); //even if movin on itself, remove original starting self

    reorderFields(copyState.fields);
    setState(copyState);
    setZIndex(-1);
    window.removeEventListener("blur", handleBlur);
}

export { handleUpperDrop, handleDrop, handleBottomDrop }