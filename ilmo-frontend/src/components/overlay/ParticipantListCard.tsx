import { useEffect, useState } from "react";
import { handleChangeState } from "src/handlers/formHandlers/handleChangeState";
import { handleSetAttended } from "src/handlers/network-handlers/handleSetAttended";
import AdminCheckbox from "../eventcreation/eventCreationFields/adminInputs/AdminCheckbox";
import FormButton from "../smallUI/FormButton";

import deleteIconURL from "assets/images/deleteicon.svg";
import { Osallistuja } from "src/types/participant-types";
import { useAttendanceStore } from "src/utils/stores/AttendanceStore";

interface ParticipantListCardProps {
    keyindex: number;
    participant: Osallistuja;
    setCurrentParticipantState: React.Dispatch<React.SetStateAction<Osallistuja[]>>;
    openItems: number[];
    handleToggle: (index: number) => void;
    disableinputs: boolean;
    setSelectedParticipantID: React.Dispatch<React.SetStateAction<string | undefined>>
};

const ParticipantListCard: React.FC<ParticipantListCardProps> = ({
    keyindex,
    participant,
    setCurrentParticipantState,
    openItems,
    handleToggle,
    disableinputs,
    setSelectedParticipantID
}) => {

    const [requestSent, setRequestSent] = useState(false); 
    const [requestFail, setRequestFail] = useState(false);

    //if the object exists, aka has been modified within this session,
    // take the object's attendance statuses and set them to state, 
    // so that the colour coded statuses of requests can be shown
    const beforeChecked = useAttendanceStore((state) => state.isInList(participant.id)); //using a stored function
    useEffect( ()=> {
        if (!!beforeChecked) {
            setRequestSent(beforeChecked.requestSent);
            setRequestFail(beforeChecked.requestFail);
        }
    }, [])

    return (
        <div
            className={"form-input-container-participants"
                + (openItems.includes(keyindex) ? " participant-card-open" : "")}
            onClick={() => handleToggle(keyindex)}
        >
            <div className="participant-index">{keyindex+1}</div>
            <div className="participant-item-container participantinfo-arrow-container">
                <div className={`arrow`}>
                    {openItems.includes(keyindex) ? "▼" : "▶"}
                </div>
            </div>
            <div className="participant-item-container participantinfo-name-container">
                <div className={"participantinfo-div"}>
                    {participant.name}
                </div>
            </div>
            <div className="participant-item-container participantinfo-email-container">
                <div className={"participantinfo-div"}>
                    {participant.userEmail}
                </div>
            </div>
            <div className="participant-item-container participantinfo-buttons-container leftborder">
                <div className={"participantinfo-div"}>
                    <FormButton 
                        className="small-paddedbutton form-button-red"
                        onClick={() => {
                            setSelectedParticipantID(participant.id);
                        }}
                        disabled={disableinputs}
                    >
                        <img src={deleteIconURL} className="buttonicon-overlay"></img>
                    </FormButton>
                    <AdminCheckbox
                        className={"form-input-checkbox"
                            + ((!requestFail && !requestSent) ? " form-checkbox-white" : "")
                            + (requestSent ? " form-checkbox-yellow" : "")
                            + (requestFail ? " form-checkbox-red" : "")
                        }
                        size="big"
                        value={participant.hasAttended}
                        setValue={(CheckboxBoolean: boolean) => { //sets attended status to local state
                            handleChangeState(
                                "participant." + keyindex + ".hasAttended",
                                CheckboxBoolean,
                                setCurrentParticipantState)
                        }}
                        onChange={(CheckboxBoolean: boolean) => { //sends attended status to server(and visual)
                            setRequestSent(true);
                            useAttendanceStore.getState().setList(
                                {participantId: participant.id, requestSent: true}
                            );
                            (async () => {
                                const result = await handleSetAttended(participant.id, CheckboxBoolean);
                                if (result.success) {
                                    setRequestSent(false);
                                    useAttendanceStore.getState().setList(
                                        {participantId: participant.id, requestSent: false}
                                    );
                                } else {
                                    setRequestFail(true);
                                    useAttendanceStore.getState().setList(
                                        {participantId: participant.id, requestFail: true}
                                    );
                                }
                            })()
                        }}
                    >
                    </AdminCheckbox>
                </div>
            </div>
        </div>
    )
};

export { ParticipantListCard };