import { tapahtuma } from "src/types/event-types";
import FormInput from "../smallUI/FormInput"
import FormTextarea from "../smallUI/FormTextarea";
import FormDateInput from "../smallUI/FormDateInput";
import { validatorMap } from "../../tests&data/validation/validatorMap"

interface EventCreationFieldsprops {
    state: tapahtuma,
    setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
    editToggle: boolean,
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
    editToggle, 
    disableToggle,
    middlepart
}) => {

    return(
        <>
            <div className={middlepart === "overlay" ? "event-overlay-left" : "formconstruction-1"}>
                <FormInput
                    name="name"
                    label="Tapahtuman nimi *"
                    type="text"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.name}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    validator={"required"}
                    disabled={disableToggle}
                />
                <FormInput
                    name="minParticipants"
                    label="Minimiosallistujat" 
                    type="number"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.minParticipants}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    disabled={disableToggle}
                />
                <FormInput
                    name="maxParticipants"
                    label="Maksimiosallistujat" 
                    type="number"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.maxParticipants}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    disabled={disableToggle}
                />
                <FormInput
                    name="place"
                    label="Tapahtumapaikka *"
                    type="text"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.place}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    validator={"required"}
                    disabled={disableToggle}
                />
                <FormTextarea
                    name="description"
                    label="Kuvaus *"
                    className={editToggle ? "form-textarea" : "form-textarea-readmode"} 
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.description}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    validator={"required"}
                    disabled={disableToggle}
                />
            </div>
            <div className={middlepart === "overlay" ? "event-overlay-middle" : "formconstruction-2"}/>

            <div className={middlepart === "overlay" ? "event-overlay-right" : "formconstruction-3"}>
                <FormDateInput
                    name="startDate *"
                    label="Tapahtuma alkaa"
                    className={editToggle ? "form-input-date" : "form-input-date dateinput-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.startDate}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    validator={validatorMap.required} //TODO not used
                    disabled={disableToggle}
                />
                <FormDateInput
                    name="endDate *"
                    label="Tapahtuma loppuu"
                    className={editToggle ? "form-input-date" : "form-input-date dateinput-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.endDate}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    validator={validatorMap.required}
                    disabled={disableToggle}
                />
                <FormDateInput
                    name="signupStarts"
                    label="Ilmoittautuminen alkaa"
                    className={editToggle ? "form-input-date" : "form-input-date dateinput-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.signupStarts}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    disabled={disableToggle}
                />
                <FormDateInput
                    name="signupEnds"
                    label="Ilmoittautuminen loppuu"
                    className={editToggle ? "form-input-date" : "form-input-date dateinput-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.signupEnds}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    disabled={disableToggle}
                />
                <FormInput
                    name="price"
                    label="Osallistumisen hinta"
                    type="number"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.price}
                    state={state}
                    setState={setState}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    disabled={disableToggle}
                />
                <div className="event-input-container">
                    <label className={"form-label"}>Kuvan URL lähde</label>
                    <input
                        className={editToggle ? "form-input" : "form-input-readmode"}
                        /*ELI: Kun käyttäjä muuttaa kentän arvoa, event objekti lähtee onchangeen
                        
                        onChange on jo ajanut siinä vaiheessa kun (e) => nuolifunktio alkaa*/
                    />
                </div>
                {/* <FormInput
                    name="owner"
                    label="Tapahtuman omistaja *"
                    type="text"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.owner}
                    state={state}
                    setState={setState}
                    disabled={disableToggle}
                /> */}
                {/*
                <FormInput
                    name="group"
                    label="Kiintiöryhmä1 nimi"
                    type="text"
                    className="form-input"
                    value={formState.quotas[0].group}
                    onChange={changeState}
                />
                <FormInput
                    name="quota"
                    label="Kiintiöryhmä1 osallistujamäärä"
                    type="text"
                    className="form-input"
                    value={formState.quotas[0].quota}
                    onChange={changeState}
                />
                */}
                {/* <FormInput
                    name="bannerImg"
                    label="Bannerimg URL"
                    type="text"
                    className={editToggle ? "form-input" : "form-input-readmode"}
                    labelClassName={middlepart === "overlay" ? "form-label-overlay" : "form-label"}
                    value={state.bannerImg}
                    state={state}
                    setState={setState}
                    disabled={disableToggle}
                /> */}
            </div>
        </>
    )
}

export default EventCreationFields;