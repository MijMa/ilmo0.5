import { useCallback, useEffect, useState } from "react";
import "src/styles/pages/allevents.css";
import BaseHeader from "src/components/smallUI/Headers";
import { handleFetchAllEvents } from "src/handlers/network-handlers/fetch/handleFetchAllEvents";
import { Tapahtuma } from "src/types/event-types";
import Overlay from "src/components/overlay/Overlay";
import { TapahtumaLista } from "src/components/smallUI/Tapahtumalista";
import SmallNavbar from "src/components/smallUI/SmallNavbar";
import { MainLayout } from "src/components/pageLayout/MainLayout";
import { TestiKaikkiTapahtumat } from "src/tests&data/testData/eventListsTestData";
import { config } from "src/envconfig";


//komponentti joka renderoi näkymän kaikista käyttäjän tapahtumista
const AllEvents = () => {
    const isLocalDev = config.VITE_ENVIRONMENT === "localdev";
    const [currentUser, setCurrentUser] = useState("");
    // Array of groups on parempi renderöintiin sillä se on helpommin laajennettavissa ja luettavampi
    // Päätän jääräpäisesti tosin toteuttaa tämän array of arrays koska se tuntuu oikealta
    // Eli jos ryhmittelen dataa, lista jossa on objekteja on tosi hyvä sillä voin liittää ryhmittelydatan 
    //  objekteihin varsinaisen datan jatkeeksi [{ryhmä, ryhmämeta, [ryhmädata]}] ja lukee helpommin obj.ryhma vs obj[0]
    const [eventsGroup, setEventsGroup] = useState<[string, Tapahtuma[]][] | null>(null);

	const [overlayVisible, setOverlayVisible] = useState(false);
	const [clickedEvent, setClickedEvent] = useState<string>();
	const [clickedEvents, setClickedEvents] = useState<Tapahtuma[]>([]);

    const fetchData = useCallback(async () => {
        const newEvents = isLocalDev ? TestiKaikkiTapahtumat : await handleFetchAllEvents();

        if (newEvents) {
            //Array.reduce on vähän niin kuin summan laskija, hyvä ryhmittelyyn
            const groupedByYear = newEvents.reduce((accumulator, event: Tapahtuma) => {
                //Failure point, new Date sotkee aikoja TODO kevyt selvitys, sama handleChangeEDate komponentissa
                const year = String(new Date(event.startDate).getFullYear());
                //Tarkastetaan että onko tarkasteltavaa vuotta olemassa listassa. 
                // y on dekonstruoitu eka arvo tarkasteltavasta alkiosta
                let existing = accumulator.find(([y]) => y === year);
                //Jos ei olemassa, luodaan vuosi-tapahtuma pari
                if (!existing) {
                    existing = [year, []];
                    accumulator.push(existing);
                }
                //Ja lisätään siihen tapahtuma, note that we're adding to a cell in accumulator by ref
                existing[1].push(event);
                return accumulator;
            }, [] as [string, Tapahtuma[]][]);
            setEventsGroup(groupedByYear);
        };
    },[] );

    useEffect(() => {
		fetchData();
	}, []);
    

    return(
        <>
            {
				overlayVisible ?
				<Overlay
                    overlayVisible={overlayVisible}
                    setOverlay={setOverlayVisible}
                    clickedEvent={clickedEvent}
                    clickedEvents={clickedEvents}
                    setClickedEvents={setClickedEvents}
                    onUpdate={fetchData}
				/>
				: null
			}
            <MainLayout header={<BaseHeader type="base" additionalStyles="baseheader-fading"/>}>
                <SmallNavbar 
                    links={[
                        config.VITE_FRONTEND_PATH_ADDUSER,
                        config.VITE_FRONTEND_PATH_USERMANAGEMENT
                    ]}
                    linktexts={["Lisää käyttäjiä", "Käyttäjienhallinta"]}
                />
                <div className="mainitem-header-allevents">
                    Kaikki menneet tapahtumat:
                </div>

                {eventsGroup &&
                    eventsGroup.map((event: [string, Tapahtuma[]], key: number) => {
                        return(
                            <div className="mainitem" key={key}>
                                <div className="mainitem-otsikko">TAPAHTUMAVUOSI {event[0]}</div>
                                <TapahtumaLista 
                                    tapahtumat={event[1]} 
                                    setOverlay={setOverlayVisible}
                                    setClickedEvent={setClickedEvent}
                                    setClickedEvents={setClickedEvents}
                                />
                            </div>
                        )
                    })
                }
            </MainLayout>
        </>
    )
}

export default AllEvents;