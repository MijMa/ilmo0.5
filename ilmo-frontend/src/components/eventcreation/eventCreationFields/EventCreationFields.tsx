import { Tapahtuma } from "src/types/event-types";
import AdminInput from "./adminInputs/AdminInput"
import AdminTextarea from "./adminInputs/AdminTextarea";
import AdminDateInput from "./adminInputs/AdminDateInput";
import AdminCheckbox from "./adminInputs/AdminCheckbox";

interface EventCreationFieldsprops {
    state: Tapahtuma,
    setState: React.Dispatch<React.SetStateAction<Tapahtuma>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
    disableToggle: boolean,
    middlepart?: string,
}

//This component renders the fields shown on the event creation page
    //Used in EventCreation and overlay's EventView
const EventCreationFields: React.FC<EventCreationFieldsprops> = ({
    state, 
    setState,
    errorState,
    setErrorState,
    disableToggle,
    middlepart
}) => {

    console.log("eventstate: ", state);
    const mainContainerPadding = middlepart === "overlay" ? "" : " form-construction-paddings"
    // An emptied max field holds "", so only a number counts as a max
    const hasMax = typeof state.maxParticipants === "number";
    // The count the backend will store: half of the current max, rounded up
    const reserveCount = hasMax && state.maxReserveParticipants != null
        ? Math.ceil(Number(state.maxParticipants) / 2)
        : null;

    // setState for the max participants field only: emptying max also unticks reserves,
    // since reserves need a max. AdminInput's change handler is shared, so it's wrapped here.
    const setStateMaxParticipants: typeof setState = (action) => setState(prev => {
        const next = typeof action === "function" ? action(prev) : action;
        return typeof next.maxParticipants === "number"
            ? next
            : { ...next, maxReserveParticipants: null };
    });

    return(
        <>
            <div className={"form-construction-container" + mainContainerPadding}>
                <div className={"formconstruction-1"}>
                    <AdminInput
                        name="name"
                        label="Tapahtuman nimi *"
                        type="text"
                        className="admin-input"
                        labelClassName="form-label"
                        value={state.name}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        validator={"required"} //Could also pass the function; formValidators.required
                        disabled={disableToggle}
                    />
                    <AdminInput
                        name="maxParticipants"
                        label="Maksimiosallistujat" 
                        type="number"
                        className="admin-input"
                        labelClassName="form-label"
                        value={state.maxParticipants}
                        setState={setStateMaxParticipants}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        disabled={disableToggle}
                    />
                    <AdminInput
                        name="place"
                        label="Tapahtumapaikka *"
                        type="text"
                        className="admin-input"
                        labelClassName="form-label"
                        value={state.place}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        validator={"required"}
                        disabled={disableToggle}
                    />
                    <AdminTextarea
                        name="description"
                        label="Kuvaus *"
                        className="admin-textarea"
                        labelClassName="form-label"
                        value={state.description}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        validator={"required"}
                        disabled={disableToggle}
                    />
                    <AdminInput
                        name="price"
                        label="Osallistumisen hinta"
                        type="number"
                        className="admin-input"
                        labelClassName="form-label"
                        value={state.price}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        disabled={disableToggle}
                    />
                    <AdminInput
                        name="bannerImgURL"
                        label="Kuvan URL lähde"
                        type="text"
                        className="admin-input"
                        labelClassName="form-label"
                        value={state.bannerImgURL}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        disabled={disableToggle}
                    />
                </div>
                <div className={"formconstruction-2"}>
                    <AdminDateInput
                        name="startDate"
                        label="Tapahtuma alkaa"
                        className={"admin-input-date"}
                        labelClassName="form-label"
                        value={state.startDate}
                        state={state}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        infoButton={true}
                        validator={"required"} //TODO not used
                        disabled={disableToggle}
                    />
                    <AdminDateInput
                        name="endDate"
                        label="Tapahtuma loppuu"
                        className={"admin-input-date"}
                        labelClassName="form-label"
                        value={state.endDate}
                        state={state}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        validator={"required"}
                        disabled={disableToggle}
                    />
                    <AdminDateInput
                        name="signupStarts"
                        label="Ilmoittautuminen alkaa"
                        className={"admin-input-date"}
                        labelClassName="form-label"
                        value={state.signupStarts}
                        state={state}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        disabled={disableToggle}
                    />
                    <AdminDateInput
                        name="signupEnds"
                        label="Ilmoittautuminen loppuu"
                        className={"admin-input-date"}
                        labelClassName="form-label"
                        value={state.signupEnds}
                        state={state}
                        setState={setState}
                        errorState={errorState}
                        setErrorState={setErrorState}
                        disabled={disableToggle}
                    />
                    <AdminCheckbox
                        size="big"
                        labelClasses="form-label"
                        className=""
                        label="Piilota osallistujien nimet"
                        value={state.hideParticipantNames}
                        setValue={(checked: boolean) =>
                            setState(prev => ({ ...prev, hideParticipantNames: checked }))
                        }
                        disabled={disableToggle}
                    />
                    {/* Reserve spots are half of max participants, rounded up.
                        The backend resizes them whenever max participants changes. */}
                    <AdminCheckbox
                        size="big"
                        labelClasses="form-label"
                        className=""
                        label={"Varasijat" + (reserveCount !== null ? " (" + reserveCount + ")" : "")}
                        value={state.maxReserveParticipants != null}
                        setValue={(checked: boolean) =>
                            setState(prev => ({ ...prev, maxReserveParticipants: checked
                                ? Math.ceil(Number(prev.maxParticipants) / 2) : null }))
                        }
                        disabled={disableToggle || !hasMax}
                    />
                    {/* <AdminInput
                        name="owner"
                        label="Tapahtuman omistaja *"
                        type="text"
                        className="admin-input"
                        labelClassName="form-label"
                        value={state.owner}
                        state={state}
                        setState={setState}
                        disabled={disableToggle}
                    /> */}
                    {/*
                    <AdminInput
                        name="group"
                        label="Kiintiöryhmä1 nimi"
                        type="text"
                        className="admin-input"
                        value={formState.quotas[0].group}
                        onChange={changeState}
                    />
                    <AdminInput
                        name="quota"
                        label="Kiintiöryhmä1 osallistujamäärä"
                        type="text"
                        className="admin-input"
                        value={formState.quotas[0].quota}
                        onChange={changeState}
                    />
                    */}
                </div>
            </div>
        </>
    )
}

export default EventCreationFields;