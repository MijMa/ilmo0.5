import { useState } from "react";
import { Osallistuja } from "src/types/participant-types";
import { Ilmoittautumislomake } from "src/types/form-types";
import { CreateParticipantFields } from "../ilmoittautuminen/CreateParticipantFields";
import "src/styles/components/smallUI/formcheckbox.css";
import "src/styles/components/overlay/overlay_participantview.css";
import "src/styles/components/smallUI/participantslist.css";
import { ParticipantListCard } from "./ParticipantListCard";


interface CreateParticipantFieldsProps {
    currentFormState: Ilmoittautumislomake;
    currentParticipantState: Osallistuja[];
    setCurrentParticipantState: React.Dispatch<React.SetStateAction<Osallistuja[]>>;
    currentErrorState: Record<string, any>;
    setCurrentErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>;
    disableinputs: boolean;
    hasSubmitted: boolean | undefined;
    setHasSubmitted: React.Dispatch<React.SetStateAction<boolean | undefined>>;
    setSelectedParticipantID: React.Dispatch<React.SetStateAction<string | undefined>>
}

const CreateParticipantsList: React.FC<CreateParticipantFieldsProps> = ({
    currentFormState,
    currentParticipantState,
    setCurrentParticipantState,
    currentErrorState,
    setCurrentErrorState,
    disableinputs,
    hasSubmitted,
    setHasSubmitted,
    setSelectedParticipantID,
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
        currentParticipantState.map((participant, key) => {
            return(
                <div className="createparticipantslist-container" key={key}>

                    <ParticipantListCard
                        keyindex={key}
                        participant={participant}
                        setCurrentParticipantState={setCurrentParticipantState}
                        openItems={openItems}
                        handleToggle={handleToggle}
                        disableinputs={disableinputs}
                        setSelectedParticipantID={setSelectedParticipantID}
                    ></ParticipantListCard>

                    <div className="participant-signupfields-container">
                    {
                        openItems.includes(key) && 
                            <CreateParticipantFields 
                                formState={currentFormState} 
                                participantState={participant}
                                setState={(update: React.SetStateAction<Osallistuja>) => {
                                    setCurrentParticipantState(prev => {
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