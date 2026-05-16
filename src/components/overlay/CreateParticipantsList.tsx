import { useState } from "react";
import { osallistuja } from "src/types/participant-types";
import { ilmoittautumislomake } from "src/types/form-types";
import { CreateParticipantFields } from "../ilmoittautuminen/CreateParticipantFields";

interface CreateParticipantFieldsProps {
    currentFormState: ilmoittautumislomake;
    participantState: osallistuja[];
    setState: React.Dispatch<React.SetStateAction<osallistuja[]>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    disableinputs: boolean;
    hasSubmitted: boolean | undefined,
    setHasSubmitted: React.Dispatch<React.SetStateAction<boolean | undefined>>,
}

const CreateParticipantsList: React.FC<CreateParticipantFieldsProps> = ({
    currentFormState,
    participantState,
    setState,
    currentErrorState,
    setCurrentErrorState,
    disableinputs,
    hasSubmitted,
    setHasSubmitted
}) => {
    const [openItems, setOpenItems] = useState<number[]>([]);
        
    const handleToggle = (index: number) => {
        setOpenItems(prev =>
            prev.includes(index)
                ? prev.filter(i => i !== index) // remove if already open
                : [...prev, index]              // add if not open
        );
    };
  
    return(
        participantState.map((participant, key) => {
            return(
                <div className="createparticipantslist-container" key={key}>
                    <div className="participant-index">{key+1}</div>
                    <button className="form-input-container-participants" onClick={() => {handleToggle(key)}}>
                        <div className="participant-item-container">
                            <div className={`arrow`}>
                                {openItems.includes(key) ? "▼" : "▶"}
                            </div>
                        </div>
                        <div className="participant-item-container">
                            <div className={"participantinfo-div"}>
                                {participant.name}
                            </div>
                        </div>
                        <div className="participant-item-container">
                            <div className={"participantinfo-div"}>
                                {participant.userEmail}
                            </div>
                        </div>
                        <div className="participant-item-container">
                            <div className={"participantinfo-div"}>

                            </div>
                        </div>
                    </button>
                    <div className="participant-signupfields-container">
                    {
                        openItems.includes(key) && 
                            <CreateParticipantFields 
                                formState={currentFormState} 
                                participantState={participant}
                                setState={(update: React.SetStateAction<osallistuja>) => {
                                    setState(prev => {
                                        const copy = [...prev];

                                        const newItem =
                                            typeof update === "function"
                                            ? update(copy[key])
                                            : update;
                                        
                                        copy[key] = newItem;
                                        return copy
                                    })
                                }}
                                errorState={currentErrorState}
                                setErrorState={setCurrentErrorState}
                                hasSubmitted={hasSubmitted}
                                setHasSubmitted={setHasSubmitted}
                                disabled={disableinputs}
                                titleless={true}
                            />
                        }
                    </div>
                </div>
            )
        })
    )
};

export default CreateParticipantsList;