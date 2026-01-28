import SignupRadio from "src/components/smallUI/SignupRadio";
import { ilmoittautumislomake } from "src/types/form-types";
import { osallistuja } from "src/types/participant-types";
import { removeFormTitles } from "src/utils/removeFormTitles";
import { handleChangeCheckbox } from "src/handlers/formHandlers/handleChangeCheckbox";
import { handleChangeParticipant } from "src/handlers/formHandlers/3handleChangeParticipant";
import { CreateSubfieldsParticipant } from "./CreateSubfieldsParticipant";
import { formValidate, participantValidate } from "src/tests&data/validation/validators";

interface CreateParticipantFieldsProps {
    formState: ilmoittautumislomake,
    participantState: osallistuja,
    setState: React.Dispatch<React.SetStateAction<osallistuja>>,
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    disabled?: boolean,
    titleless?: boolean
}

/*
    Ottaa formstaten ja participantstaten ja luo näkymän osallistujan vastauksien muokkaamiseksi

    Formstate on mukana jotta input-kentät voidaan esittää niiden tyypin mukaisesti
        ja jotta radio buttonien kaikki vaihtoehdot voi näyttää
    Handlerit taas muokkaavat participantstatea
    Otsikot ja pikkutekstit voidaan jättää pois jotta käyttäjän on helpompi hahmottaa vastauksien rakenne,
        tekstien poistaminen myös auttaa käyttäjää huomioimaan että hän on muuttamassa käyttäjän vastauksia
        eikä lomakkeen rakennetta

    Formstatessa on tallennettuna otsikot, participantstatessa ei, formstatesta poistetaan otsikot
        jonka jälkeen elementtejä voidaan indeksoida .map-avaimen mukaan ja unohdetaan order-propertyn käyttö 

    Additional note: There are repeated elements here & @ subfields, needs refactor(generatefield)
*/
//Käytetään ilmoittautuminen -sivulla ja overlayn participant -sivulla
const CreateParticipantFields: React.FC<CreateParticipantFieldsProps> = ({
    formState,
    participantState,
    setState,
    errorState,
    setErrorState,
    disabled = false,
    titleless = false,
}) => {

    //Did we wish the form structure to not have titles?
    var kentatArr: ilmoittautumislomake["fields"] = [];
    if (titleless) {
        kentatArr = Object.values<ilmoittautumislomake["fields"][0]>(removeFormTitles(formState).fields)
    } else kentatArr = Object.values<ilmoittautumislomake["fields"][0]>(formState.fields);

    return(
        <>
            {kentatArr.map((stateObj, key: number) => {
                const validatorBool = stateObj.validators.length > 0; //Prolly dont need this  
                if (
                    stateObj.type === "input" ||
                    stateObj.type === "email" ||
                    stateObj.type === "name"
                ) {
                    return(
                        <div className="form-input-container" key={key}>
                            <label className="form-label">{stateObj.value}</label>
                            <div className="createfields-container">
                                <input
                                    name={key.toString()}
                                    type={stateObj.type}
                                    className={"form-input"}
                                    value={participantState.answers[key].value}
                                    onChange={(e) => {
                                        handleChangeParticipant(
                                            e,
                                            participantState,
                                            setState,
                                            "state.answers." + key,
                                        )
                                        validatorBool && 
                                        participantValidate(
                                            e.target.value,
                                            stateObj.validators,
                                            "state.answers." + key,
                                            setErrorState
                                        )
                                    }}
                                    disabled={disabled}
                                />
                            </div>
                            {(Object.keys(errorState).includes(""+"state.answers." + key)) && 
                                <div className='validation-error'>{errorState["state.answers." + key]}</div>
                            }
                            <CreateSubfieldsParticipant 
                                formState={formState}
                                participantState={participantState}
                                setState={setState}
                                errorState={errorState}
                                setErrorState={setErrorState}
                                statePath={"state.answers." + key + ".subFields"}
                                fieldIndex={key}
                                titleless={titleless}
                            />
                        </div>
                    )
                }
                else if (stateObj.type === "header" && !titleless) return(
                    <div className="createfields-container" key={key}>
                        <header
                            className="form-header"
                        >
                            {stateObj.value}
                        </header>
                        <CreateSubfieldsParticipant
                            formState={formState}
                            participantState={participantState}
                            setState={setState}
                            errorState={errorState}
                            setErrorState={setErrorState}
                            statePath={"state.answers." + key + ".subFields"}
                            fieldIndex={key}
                            titleless={titleless}
                        />
                    </div>
                )
                else if (stateObj.type === "div" && !titleless) return(
                    <div className="createfields-container" key={key}>
                        <div className="form-text-div">{stateObj.value}</div>
                        <CreateSubfieldsParticipant
                            formState={formState}
                            participantState={participantState}
                            setState={setState}
                            errorState={errorState}
                            setErrorState={setErrorState}
                            statePath={"state.answers." + key + ".subFields"}
                            fieldIndex={key}
                            titleless={titleless}
                        />
                    </div>
                )
                else if (stateObj.type === "textarea") return(
                    <div className="form-input-container" key={key}>
                        <label className="form-label">{stateObj.value}</label>
                        <div className="createfields-container">
                            <textarea 
                                name={key.toString()}
                                className={"form-textarea"}
                                value={participantState.answers[key].value}
                                onChange={(e) => handleChangeParticipant(
                                    e,
                                    participantState,
                                    setState,
                                    "state.answers." + key
                                )}
                                rows={3}
                                cols={50}
                                disabled={disabled}
                            />
                        </div>
                        <CreateSubfieldsParticipant
                            formState={formState}
                            participantState={participantState}
                            setState={setState}
                            errorState={errorState}
                            setErrorState={setErrorState}
                            statePath={"state.answers." + key + ".subFields"}
                            fieldIndex={key}
                            titleless={titleless}
                        />
                    </div>
                )
                else if (stateObj.type === "checkbox") return(
                    <div className="form-input-container" key={key}>
                        <div className="createfields-container">
                            <div className="checkbox-div">
                                <input
                                    name={key.toString()}
                                    type="checkbox"
                                    className={"form-input-checkbox"}
                                    value={participantState.answers[key].value} // a string value
                                    checked={participantState.answers[key].value === "true"}
                                    onChange={(e) => handleChangeCheckbox(
                                        e, 
                                        participantState,
                                        setState,
                                        "state.answers." + key
                                    )}
                                    disabled={disabled}
                                />
                                <label className="checkbox-label">{stateObj.value}</label>
                            </div>
                        </div>
                        <CreateSubfieldsParticipant
                            formState={formState}
                            participantState={participantState}
                            setState={setState}
                            errorState={errorState}
                            setErrorState={setErrorState}
                            statePath={"state.answers." + key + ".subFields"}
                            fieldIndex={key}
                            titleless={titleless}
                        />
                    </div>
                )
                else if (stateObj.type === "radio") return(
                        <div className="form-input-container" key={key}>
                            <label className="form-label">{stateObj.label}</label>
                            <div className="createfields-container">
                                <SignupRadio
                                    order={key}
                                    value={formState.fields[stateObj.order].value} //HUOM ottaa valinta-arvonsa formstatesta
                                    state={participantState}
                                    setState={setState}
                                    statePath={"state.answers." + key}
                                    disabled={disabled}
                                />
                            </div>
                            <CreateSubfieldsParticipant
                                formState={formState}
                                participantState={participantState}
                                setState={setState}
                                errorState={errorState}
                                setErrorState={setErrorState}
                                statePath={"state.answers." + key + ".subFields"}
                                fieldIndex={key}
                                titleless={titleless}
                            />
                        </div>
                );
                return ( //Fallback
                    <div key={key}>INVALID FIELD INPUT</div>
                );
            })}
        </>
    )
}

export { CreateParticipantFields }