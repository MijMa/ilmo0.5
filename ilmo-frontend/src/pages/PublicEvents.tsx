import "src/styles/pages/koti.css";
import "src/styles/components/smallUI/labels.css"
import "src/styles/components/smallUI/mainitem.css"
import "@fontsource/inter/400.css";
import { useEffect, useState } from "react";
import { emptyPublicEventListObj } from "src/tests&data/eventlistobj";
import { PublicEventLists } from "src/types/amalgamations";
import { ParticipantCounts } from "src/types/participant-types";
import { fetchPublicData } from "src/utils/services/fetchPublicData";
import { TapahtumaLista } from "src/components/smallUI/Tapahtumalista";
import BaseHeader from "src/components/smallUI/Headers";
import { MainLayout } from "src/components/pageLayout/MainLayout";
import { config } from "src/envconfig";

// Public landing page at the site root, listing events that link to their sign-up forms
const PublicEvents = () => {
    const isLocalDev = config.VITE_ENVIRONMENT === "localdev";
    const [tapahtumaListat, setTapahtumaListat] = useState<PublicEventLists | null>(emptyPublicEventListObj);
    //Participant counts by form id, fetched after the lists. Stays undefined in localdev
    const [participantCounts, setParticipantCounts] = useState<Record<string, ParticipantCounts | null>>();

    useEffect(() => {
        fetchPublicData(setTapahtumaListat, setParticipantCounts, isLocalDev);
    }, []);

    return (
        <main className="landing">
            <MainLayout header={<BaseHeader type="minimal"/>}>
                <h1 style={{ fontFamily: "Inter" }}>Kaikki Asteriskin tapahtumat</h1>

                <div className="mainitem">
                    <TapahtumaLista
                        headerText="Ilmoittautuminen auki:"
                        tapahtumat={tapahtumaListat?.openEvents ?? null}
                        participantCounts={participantCounts}
                        linkToForm
                    />
                </div>
                <div className="mainitem">
                    <TapahtumaLista
                        headerText="Ilmoittautuminen avautuu pian:"
                        tapahtumat={tapahtumaListat?.openingSoonEvents ?? null}
                        participantCounts={participantCounts}
                        linkToForm
                    />
                </div>
            </MainLayout>
        </main>
    )
}

export default PublicEvents;
