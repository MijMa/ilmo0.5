import "src/styles/smallUI/formdateinput.css"

import { tapahtuma } from "src/types/event-types";
import { useEffect, useRef, useState } from "react";
import { handleDateKeyDown } from "../../handlers/formHandlers/handleDateKeyDown";
import { handleDatePaste } from "../../handlers/formHandlers/handleDatePaste";
import { 
    handleDayChange,
    handleMonthChange,
    handleYearChange,
    handleMinuteChange,
    handleSecondsChange
} from "../../handlers/formHandlers/dateChangers";
import { checkIfDateFull, checkIfTimeFull } from "src/utils/checkIfFull";
import { applyDatePartsToInputs } from "src/utils/applyDatePartsToInputs";
import { fillMissingZero } from "src/utils/dateInputNormalization/fillMissingZero";
import z from "zod";


interface inputproptypes {
    name: string,
    label: string,
    className: string,
    labelClassName?: string,
    value: string | number,
    state: tapahtuma,
    setState: React.Dispatch<React.SetStateAction<tapahtuma>>,
    errorState: Record<string, any>,
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    validator?: (value: string) => z.ZodSafeParseResult<string>,
    disabled?: boolean,
};

// This component contains day, month, year, hour, minute fields
const FormDateInput: React.FC<inputproptypes> = ({
    label,
    name,
    className,
    labelClassName,
    value,
    state,
    setState,
    errorState,
    setErrorState,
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

    useEffect(() => {
        applyDatePartsToInputs(String(value), refs);
        checkIfDateFull(refs, dateContainerRef);
        checkIfTimeFull(refs, timeContainerRef);
    }, [value]) //unholy code, basically reinventing a controlled input

    return (
        <div className="event-input-container">
            <label className={labelClassName ? labelClassName : "form-label"}>{label}
                {validator ? " *" : ""}    
            </label>
            <div className="date-container">
                <div className="date-input-container" ref={dateContainerRef}>
                    <input
                        name={"0"}
                        type="text"
                        className={className}
                        ref={refs[0]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[2]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs, dateContainerRef)}
                        onChange={(e) => handleDayChange(name, setState, dateContainerRef, refs, refs[0], refs[1])}
                        onBlur={e => {
                            fillMissingZero(name, 2, refs[0], refs, setState);
                            checkIfDateFull(refs, dateContainerRef);
                        }}
                        disabled={disabled}
                    />
                    <div className="separator">/</div>
                    <input
                        name={"1"}
                        type="text"
                        className={className}
                        ref={refs[1]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[1]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs, dateContainerRef)}
                        onChange={(e) => handleMonthChange(name, setState, dateContainerRef, refs, refs[1], refs[2])}
                        onBlur={e => {
                            fillMissingZero(name, 2, refs[1], refs, setState);
                            checkIfDateFull(refs, dateContainerRef);
                        }}
                        disabled={disabled}
                    />
                    <div className="separator">/</div>
                    <input
                        name={"2"}
                        type="text"
                        className={className}
                        ref={refs[2]}
                        maxLength={4}
                        placeholder="____"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[0]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs, dateContainerRef)}
                        onChange={(e) => handleYearChange(name, setState, dateContainerRef, refs, refs[2], refs[3])}
                        onBlur={e => {
                            fillMissingZero(name, 4, refs[2], refs, setState);
                            checkIfDateFull(refs, dateContainerRef);
                        }}
                        disabled={disabled}
                    />
                </div>&nbsp;
                <div className="time-input-container" ref={timeContainerRef}>
                    <input
                        name={"3"}
                        type="text"
                        className="form-input-time"
                        ref={refs[3]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[3]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs, timeContainerRef)}
                        onChange={(e) => handleMinuteChange(name, setState, timeContainerRef, refs, refs[3], refs[4])}
                        onBlur={e => {
                            fillMissingZero(name, 2, refs[3], refs, setState);
                            checkIfTimeFull(refs, timeContainerRef);
                        }}
                        disabled={disabled}
                    />
                    <div className="separator">/</div>
                    <input
                        name={"4"}
                        type="text"
                        className="form-input-time"
                        ref={refs[4]}
                        maxLength={2}
                        placeholder="__"
                        //Huom dateArrayn formaatti; yyyy-mm-ddThh:mm:ss.000Z
                        // value={dateArray[4]}
                        onKeyDown={handleDateKeyDown}
                        onPaste={(e) => handleDatePaste(e, name, setState, refs, timeContainerRef)}
                        onChange={(e) => handleSecondsChange(name, setState, timeContainerRef, refs, refs[4])}
                        onBlur={e => {
                            fillMissingZero(name, 2, refs[4], refs, setState);
                            checkIfTimeFull(refs, timeContainerRef);
                        }}
                        disabled={disabled}
                    />
                </div>
            </div>
        </div>
    )
}

export default FormDateInput;