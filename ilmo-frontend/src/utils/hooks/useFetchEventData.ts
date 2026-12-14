import { useCallback, useEffect, useState } from "react"
import { fetchEventData, FetchEventDataReturn } from "../services/fetchEventData";

import initialEventState from "src/tests&data/initialEventState";
import initialFormState from "src/tests&data/initialFormState"
import { initParticipantNameData } from "src/tests&data/testData/participantNameData";
import { emptyParticipant } from "src/tests&data/participantobj";
import initParticipant from "src/tests&data/initialParticipantState";
import { Osallistuja } from "src/types/participant-types";
import { establishpantCountStream } from "src/handlers/network-handlers/stream/setStreamParticipants";

type FetchEventDataArgs = (
    formId: string,
    devmode?: string,
) => {
    data: FetchEventDataReturn | undefined,
    participantState: Osallistuja,
    setParticipantState: React.Dispatch<React.SetStateAction<Osallistuja>>,
    loading: boolean,
    refetch: () => void,
    // error: any //For displaying errors, likely won't be used, removed from return
};

//Hook used by ilmoittautuminen page to fetch all the data it requires to load the page and
// establish the participant count stream
export const useFetchEventData: FetchEventDataArgs = (formId, devmode) => {

    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<FetchEventDataReturn>();
    const [participantState, setParticipantState] = useState<Osallistuja>(emptyParticipant);
    const [, setError] = useState<Error|null>(null); //error isn't returned yet, see the type above
    //Bumping this re-runs the fetch effect
    const [reloadKey, setReloadKey] = useState(0);
    const refetch = useCallback(() => setReloadKey(k => k + 1), []);
    const baseparticipant = window.structuredClone(emptyParticipant);

    useEffect(() => {

        const ac = new AbortController();
        let closeStream: (() => void) | undefined;
        setLoading(true);
        setError(null);

        const dataFetchFunction = async () => {
            try {

                if (devmode === "localdev") {
                    // Same split as the backend: names past the max are reserves
                    const max = initialEventState.maxParticipants;
                    const total = initParticipantNameData.length;
                    setData({
                        eventData: initialEventState,
                        formData: initialFormState,
                        formError: null,
                        participantCount: {
                            participants: max === null ? total : Math.min(total, max),
                            maxParticipants: max,
                            reserveParticipants: max === null ? 0 : Math.max(total - max, 0),
                            maxReserveParticipants: initialEventState.maxReserveParticipants ?? null,
                        },
                        participantNames: initParticipantNameData
                    });
                    setParticipantState(initParticipant);
                    setLoading(false)
                    return;
                }

                const eventdata = await fetchEventData(formId, ac.signal);
                setData(eventdata);

                if (eventdata.formData && eventdata.formData.id) {
                    closeStream = establishpantCountStream(eventdata.formData.id, setData);
                }
                //Adding answer cells to baseparticipant that match form input fields into the answers object
                //we're basically constructing participantstate from nothing(using formstate's structure)
                if (eventdata.formData) {
                    let  y = 0;
                    for (let i = 0; i < eventdata.formData.fields.length; i++) {
                        //If we're looking at a form field which is not a header/div, push a new cell into answers
                        //The point is to leave titles and headers out of the pstate, they don't represent answer data
                        if (eventdata.formData.fields[i].type !== "header" && eventdata.formData.fields[i].type !== "div") {
                            baseparticipant.answers.push({order: y, value: "", subFields: []})
                            //Subfield push part if there's subfields in formstate
                            if (eventdata.formData.fields[i].subFields.length > 0) {
                                const currSubfields = eventdata.formData.fields[i].subFields;
                                for(let i2 = 0; i2 < currSubfields.length; i2++) {
                                    baseparticipant.answers[y].subFields.push({order: i2, value: ""})
                                }                        
                            }
                            y++
                        }
                    }
                }
                setParticipantState(baseparticipant);
                setLoading(false);

                if (devmode === "development") {
                    baseparticipant.answers[0].value = "asdar",
                    baseparticipant.answers[1].value = "asdar@asdarmail.asd"
                };

            } catch (err: any) { //error can be typed as unknown and then checked like if error instanceof Error ...
                if (err.name === "AbortError") {
                    console.log("Fetch aborted");
                } else {
                    setError(err);
                }
            }
        };

        dataFetchFunction();

        //Cancel the fetch and close the stream on unmount or changing formId
        return () => {
            ac.abort();
            closeStream?.();
        };
    }, [formId, reloadKey]);


    return { data, participantState, setParticipantState, loading, refetch };
};