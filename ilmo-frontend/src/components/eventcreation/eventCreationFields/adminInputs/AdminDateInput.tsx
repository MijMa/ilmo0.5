import "src/styles/components/smallUI/formdateinput.css"

import { Tapahtuma } from "src/types/event-types";
import { useEffect, useRef, useState } from "react";
import { handleDateKeyDown } from "../../../../handlers/formHandlers/handleDateKeyDown";
import { handleDatePaste } from "../../../../handlers/formHandlers/handleDatePaste";
import { 
    handleDayChange,
    handleMonthChange,
    handleYearChange,
    handleHourChange,
    handleMinuteChange,
    handleSecondsChange
} from "../../../../handlers/formHandlers/dateChangers";
import { checkIfDateFull, checkIfTimeFull } from "src/utils/checkIfFull";
import { applyDatePartsToInputs } from "src/utils/applyDatePartsToInputs";
import { fillMissingZero } from "src/utils/inputNormalization/dateInputNormalization/fillMissingZero";
import { InfoButton } from "../../../smallUI/infoButton";


interface inputproptypes {
    name: string,
    label: string,
    className: string,
    labelClassName?: string,
    value: string | null | undefined,
    state: Tapahtuma,
    setState: React.Dispatch<React.SetStateAction<Tapahtuma>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    infoButton?: boolean,
    validator?: string, 
    disabled?: boolean,
};

// This component contains day, month, year, hour, minute fields
const AdminDateInput: React.FC<inputproptypes> = ({
    label,
    name,
    className,
    labelClassName,
    value,
    setState,
    errorState,
    setErrorState,
    infoButton = false,
    validator, //TODO unused
    disabled,
}) => {

    const refs = [
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
        useRef<HTMLInputElement>(null),
    ];
    const dateContainerRef = useRef<HTMLInputElement>(null);
    const timeContainerRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState<string | undefined>();

    //unholy code, basically reinventing a controlled input
    //I'm taking the react state value from the state above (a full date), than spreading it
    useEffect(() => {
        applyDatePartsToInputs(String(value), refs);
        checkIfDateFull(refs, dateContainerRef); //styling related
        checkIfTimeFull(refs, timeContainerRef); //styling related
    }, [])

    return (
        <div className="event-input-container">
            <label className={labelClassName ? labelClassName : "form-label"}>{label}
                {validator ? " *" : ""}    
            </label>
            <div className="date-container">
                <div className="date-input-container" ref={dateContainerRef}>
                    <input
                        title="Päivä"
                        aria-label="Päivä"
                        name={"0"}
                        type="text"
                        className={disabled ? className + " dateinput-readmode" : className}
                        ref={refs[0]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[2]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs)}
                        onChange={() => handleDayChange(name, setState, refs, refs[0], refs[1])}
                        onBlur={() => {
                            fillMissingZero(name, 2, refs[0], refs, setState);
                            checkIfDateFull(refs, dateContainerRef);
                        }}
                        disabled={disabled}
                    />
                    <div className={disabled ? "separator dateinput-readmode" : "separator"}>/</div>
                    <input
                        title="Kuukausi"
                        aria-label="Kuukausi"
                        name={"1"}
                        type="text"
                        className={disabled ? className + " dateinput-readmode" : className}
                        ref={refs[1]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[1]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs)}
                        onChange={() => handleMonthChange(name, setState, refs, refs[1], refs[2])}
                        onBlur={() => {
                            fillMissingZero(name, 2, refs[1], refs, setState);
                            checkIfDateFull(refs, dateContainerRef);
                        }}
                        disabled={disabled}
                    />
                    <div className={disabled ? "separator dateinput-readmode" : "separator"}>/</div>
                    <input
                        title="Vuosi"
                        aria-label="Vuosi"
                        name={"2"}
                        type="text"
                        className={disabled ? className + " dateinput-readmode" : className}
                        ref={refs[2]}
                        maxLength={4}
                        placeholder="____"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[0]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs)}
                        onChange={() => handleYearChange(name, setState, refs, refs[2], refs[3])}
                        onBlur={() => {
                            fillMissingZero(name, 4, refs[2], refs, setState);
                            checkIfDateFull(refs, dateContainerRef);
                        }}
                        disabled={disabled}
                    />
                </div>
                <div className="dateinput-space-separator"></div>
                <div className="time-input-container" ref={timeContainerRef}>
                    <input
                        title="Tunti"
                        aria-label="Tunti"
                        name={"3"}
                        type="text"
                        className={disabled ? className + " dateinput-readmode" : className}
                        ref={refs[3]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[3]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs)}
                        onChange={() => handleHourChange(name, setState, refs, refs[3], refs[4])}
                        onBlur={() => {
                            fillMissingZero(name, 2, refs[3], refs, setState);
                            checkIfTimeFull(refs, timeContainerRef);
                        }}
                        disabled={disabled}
                    />
                    <div className={disabled ? "separator dateinput-readmode" : "separator"}>/</div>
                    <input
                        title="Minuutti"
                        aria-label="Minuutti"
                        name={"4"}
                        type="text"
                        className={disabled ? className + " dateinput-readmode" : className}
                        ref={refs[4]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[4]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs)}
                        onChange={() => handleMinuteChange(name, setState, refs, refs[4])}
                        onBlur={() => {
                            fillMissingZero(name, 2, refs[4], refs, setState);
                            checkIfTimeFull(refs, timeContainerRef);
                        }}
                        disabled={disabled}
                    />
                </div>

                {infoButton && <InfoButton
                    infoText="Päivän päätös merkitään 00:00 tulevalle päivälle (24:00 ei ole olemassa)"
                />}
            </div>
        </div>
    )
}

export default AdminDateInput;