import "src/styles/pages/koti.css";
import "src/styles/components/smallUI/labels.css"
import "src/styles/components/smallUI/mainitem.css"
import "@fontsource/inter/400.css";
import { useEffect, useState } from "react";
import { emptyEventListObj } from "src/tests&data/eventlistobj";
import { eventAmalgam } from "src/types/amalgamations";
import { fetchPublicData } from "src/utils/services/fetchPublicData";
import { TapahtumaLista } from "src/components/smallUI/Tapahtumalista";
import BaseHeader from "src/components/smallUI/Headers";
import { MainLayout } from "src/components/pageLayout/MainLayout";

// Public landing page at the site root, listing events that link to their sign-up forms
const PublicSignups = () => {
    const isLocalDev = import.meta.env.VITE_ENVIRONMENT === "localdev";
    const [tapahtumaListat, setTapahtumaListat] = useState<eventAmalgam | null>(emptyEventListObj);

    useEffect(() => {
        fetchPublicData(setTapahtumaListat, isLocalDev);
    }, []);

    return (
        <main className="landing">
            <MainLayout
                header={<BaseHeader type="minimal"/>}
                mainAreaClasses="mainarea-koti"
            >
                <h1>Kaikki Asteriskin tapahtumat</h1>

                <div className="mainitem">
                    <TapahtumaLista
                        headerText="Tulevat tapahtumat:"
                        tapahtumat={tapahtumaListat?.upcomingEvents ?? null}
                        linkToForm
                    />
                </div>
                <div className="mainitem">
                    <TapahtumaLista
                        headerText="Menneet tapahtumat:"
                        tapahtumat={tapahtumaListat?.pastEvents ?? null}
                        linkToForm
                    />
                </div>
            </MainLayout>
        </main>
    )
}

export default PublicSignups;
