import { useState } from "react";
import { handleCreateSignup } from "src/handlers/network-handlers/handleCreateSignup";
import { Osallistuja } from "src/types/participant-types";
import { clearParticipantValues } from "../recursiveNonsense/clearParticipantValues";
import { Ilmoittautumislomake } from "src/types/form-types";
import { IlmoittautumisError } from "src/types/networkErrors/ilmoittautumisError";

type useParticipantSubmit = (
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    formData: Ilmoittautumislomake | null | undefined,
    errorState: Record<string, any>,
    refetch?: () => void,
) => {
    requestError: IlmoittautumisError,
    hasSignedUp: boolean,
    setHasSignedUp: React.Dispatch<React.SetStateAction<boolean>>,
    signedUpOrder: number | null,
    hasSubmitted: boolean | undefined,
    submitAttempts: number,
    handleSubmit: () => Promise<void>,
};

export const useParticipantSubmit: useParticipantSubmit = (
    participantState, setParticipantState, formData, errorState, refetch
) => {
    const [requestError, setRequestError] = useState({status: 0, message: ""});
    //Has the user successfully signed up?
    const [hasSignedUp, setHasSignedUp] = useState<boolean>(false);
    //Queue position (order) of the latest successful sign-up, used to show a reserve position
    const [signedUpOrder, setSignedUpOrder] = useState<number | null>(null);
    //Has the user tried to submit the form?
    const [hasSubmitted, setHasSubmitted] = useState<boolean | undefined>(undefined);
    const [submitAttempts, setSubmitAttempts] = useState<number>(0);

    //Sets a bunch of setters and submits participantstate
    const handleSubmit = (async () => {
        try {
            if (formData === null || formData === undefined) return; //mostly ts error guard, better ways needed
            setRequestError({status: 0, message: ""}); //a new attempt clears the last request's error
            setHasSubmitted(true);
            setSubmitAttempts((prev) => (prev+1));
            if ((Object.entries(errorState).length === 0) === false) {
                return; // fast return if errors exist
            }
            const response = await handleCreateSignup(
                formData,
                participantState,
            );
            setSignedUpOrder(response.data?.order ?? null); //backend returns the created participant
            setHasSignedUp(true);
            refetch?.(); //Refresh page data after success
            setHasSubmitted(undefined);
            setSubmitAttempts(0);
            //clear participant values from form after successful request
            setParticipantState && setParticipantState(prev => {
                return clearParticipantValues(prev);
            });

        } catch (error: any) {
            console.log("error is: ", error);
            setHasSignedUp && setHasSignedUp(false);
            setRequestError(error);
            // 502 = the sign-up was saved but its email failed. The error stays on screen,
            // the rest resets like after a success so the form isn't sent twice
            if (error?.status === 502) {
                refetch?.();
                setHasSubmitted(undefined);
                setSubmitAttempts(0);
                setParticipantState(prev => clearParticipantValues(prev));
            }
        }
    })

    return {
        requestError,
        hasSignedUp,
        setHasSignedUp,
        signedUpOrder,
        hasSubmitted,
        submitAttempts,
        handleSubmit,
    };
}