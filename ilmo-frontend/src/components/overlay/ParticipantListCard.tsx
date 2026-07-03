import { useState } from "react";
import { handleChangeState } from "src/handlers/formHandlers/handleChangeState";
import { handleSetAttended } from "src/handlers/network-handlers/handleSetAttended";
import FormCheckbox from "../smallUI/FormCheckbox";
import FormButton from "../smallUI/FormButton";

import deleteIconURL from "assets/images/deleteicon.svg";
import { osallistuja } from "src/types/participant-types";
import { useAttendanceStore } from "src/utils/stores/AttendanceStore";
import { ConfirmationPopup } from "../smallUI/ConfirmationPopup";
import { handleDeleteParticipant } from "src/handlers/network-handlers/handleDeleteParticipant";


interface ParticipantListCardProps {
    keyindex: number;
    participant: osallistuja;
    setCurrentParticipantState: React.Dispatch<React.SetStateAction<osallistuja[]>>;
    openItems: number[];
    handleToggle: (index: number) => void;
    disableinputs: boolean;
};

const ParticipantListCard: React.FC<ParticipantListCardProps> = ({
    keyindex,
    participant,
    setCurrentParticipantState,
    openItems,
    handleToggle,
    disableinputs
}) => {

    const [requestSent, setRequestSent] = useState(false); 
    const [requestFail, setRequestFail] = useState(false);
    const [popupVisible, setPopupVisible] = useState(false);

    //using stored function in AttendanceStore.ts
    const beforeChecked = useAttendanceStore((state) => state.isInList(participant.id))
    if (!!beforeChecked) { //if the object exists
        setRequestSent(beforeChecked.requestSent); //Take the object's attendance statuses and set them to state
        setRequestFail(beforeChecked.requestFail);
    }

    return (
        <div className="form-input-container-participants" onClick={() => handleToggle(keyindex)}>
            <ConfirmationPopup
                popupText="Haluatko todella poistaa osallistujan tapahtumasta?"
                isVisible={popupVisible}
                setPopupVisible={setPopupVisible}
                hasButtons={true}
                yesOnclick={async () => {
                    const participantResponse = await handleDeleteParticipant(
                        participant.id);
                    if (participantResponse.participants) { //only success returns participants list
                        setCurrentParticipantState(participantResponse.participants);
                    }
                }}
            />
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
                        onClick={() => {
                            setPopupVisible((prev) => !prev);
                        }}
                        className="small-paddedbutton form-button-red"
                        disabled={disableinputs}
                    >
                        <img src={deleteIconURL} className="buttonicon-overlay"></img>
                    </FormButton>
                    <FormCheckbox
                        className={"form-input-checkbox"
                            + ((!requestFail && !requestSent) ? " form-checkbox-white" : "")
                            + (requestSent ? " form-checkbox-yellow" : "")
                            + (requestFail ? " form-checkbox-red" : "")
                        }
                        size="big"
                        value={participant.hasAttended}
                        setValue={(CheckboxBoolean: boolean) => {
                            handleChangeState(
                                "participant." + keyindex + ".hasAttended",
                                CheckboxBoolean,
                                setCurrentParticipantState)
                        }}
                        onChange={(CheckboxBoolean: boolean) => {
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
                    </FormCheckbox>
                </div>
            </div>
        </div>
    )
};

export { ParticipantListCard };