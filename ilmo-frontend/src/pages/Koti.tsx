import "src/styles/koti.css";
import "src/styles/smallUI/admininput.css"
import "src/styles/smallUI/labels.css"
import "@fontsource/inter/400.css";
import asteriskilogoURL from "assets/images/asteriski-logo.png";
import { emptyEventListObj } from "src/tests&data/eventlistobj";
import { useEffect, useState } from "react";
import { TapahtumaLista } from "src/components/overlay/Tapahtumalista";
import { TapahtumaHaku } from "src/components/smallUI/TapahtumaHaku";
import EventCreation from "src/components/eventcreation/EventCreation";
import Overlay from "src/components/overlay/Overlay";
import { eventAmalgam } from "src/types/amalgamations";
import { UserInfo } from "src/components/smallUI/UserInfo";
import { fetchAdminData } from "src/utils/services/fetchAdminData";
import { Tapahtuma } from "src/types/event-types";
import { KotiNavbar } from "src/components/smallUI/KotiNavbar";


const Koti = () => {
	const isLocalDev = import.meta.env.VITE_ENVIRONMENT === "localdev";
	const isDev = import.meta.env.VITE_ENVIRONMENT === "development";
	const [allEvents, setAllEvents] = useState<Tapahtuma[]>([]);
	const [tapahtumaListat, setTapahtumaListat] = useState<eventAmalgam | null>(emptyEventListObj);
	
	const [overlayVisible, setOverlayVisible] = useState(false);
	const [clickedEvent, setClickedEvent] = useState<string>(); //Tracks most recently clicked event id to not add multiples
	const [clickedEvents, setClickedEvents] = useState<Tapahtuma[]>([]); //Storage for modified events within the session
	const [searchItem, setSearchItem] = useState("");
	const [showCreation, setShowCreation] = useState<boolean>(false);
	const [showSearchbar, setShowSearchbar] = useState<boolean>(false);
	const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const searchTerm = e.target.value;
		setSearchItem(searchTerm);
	}

	useEffect(() => {
		fetchAdminData(setAllEvents, setTapahtumaListat, isLocalDev);
	}, []);

	return (
		<main className="landing">
			{
				overlayVisible ?
				<Overlay
					overlayVisible={overlayVisible}
					setOverlay={setOverlayVisible}
					clickedEvent={clickedEvent}
					clickedEvents={clickedEvents}
					setClickedEvents={setClickedEvents}
					onUpdate={() => fetchAdminData(setAllEvents, setTapahtumaListat, isLocalDev)}
				/>
				: null
			}
			<div className="grid-container-admin">
				<header className="headerarea">
					<div className="headeritem">
						<div className="logodiv">
							<a className="logolink" href="https://www.asteriski.fi">
								<img className="headerlogo" src={asteriskilogoURL}></img>
							</a>
						</div>
						<div className="titletext">Ilmo 0.5</div>
					</div>
					<div className="headeritem">
						<UserInfo
							isLocalDev={isLocalDev}
							isDev={isDev}
							setTapahtumaListat={setTapahtumaListat}
							setAllEvents={setAllEvents}
						/>
					</div>
				</header>
				<div className="leftarea" ></div>
				<div className="mainarea">
					<KotiNavbar
						links={["admin/allevents", "admin/lisaa-kayttaja", "admin/kayttajienhallinta"]}
						linktexts={["Kaikki tapahtumat", "Lisää käyttäjiä", "Käyttäjienhallinta"]}
						setShowCreation={setShowCreation}
						setShowSearchbar={setShowSearchbar}
					/>					
					{showSearchbar &&
						<div className="tapahtumatoiminnot">
							<p className="nappi-ikonicredit">icon credit: kliwir art @flaticon.com</p>
							<div className="searchcontainer" style={{margin: "0vh 0vw 2vh 0vw"}}>
								<label>Hae tapahtumia</label>
								<input 
									id="tapahtumahaku"
									className="tapahtumahaku"
									placeholder="Search.."
									onChange={handleInputChange}
								/>
							</div>
						</div>
					}

					{showCreation && <div className="mainitem">
						<EventCreation/>
					</div>}
					{searchItem && 
						<div className="mainitem">
							<div className="mainitem-otsikko" style={{height: "fit-content"}}>
								Hakutulokset:
							</div>
							<TapahtumaHaku
								hakusana={searchItem}
								tapahtumat={allEvents}
								setOverlay={setOverlayVisible}
								setClickedEvent={setClickedEvent}
								setClickedEvents={setClickedEvents}
							/>
						</div>
					}

					<div className="mainitem">
						<div className="mainitem-otsikko">Uusimmat luodut tapahtumat:</div>
							<TapahtumaLista 
								tapahtumat={tapahtumaListat?.newEvents ?? null} 
								setOverlay={setOverlayVisible}
								setClickedEvent={setClickedEvent}
								setClickedEvents={setClickedEvents}
							/>
					</div>
					<div className="mainitem">
						<div className="mainitem-otsikko">Tulevat tapahtumat:</div>
							<TapahtumaLista 
								tapahtumat={tapahtumaListat?.upcomingEvents ?? null} 
								setOverlay={setOverlayVisible}
								setClickedEvent={setClickedEvent}
								setClickedEvents={setClickedEvents}
							/>
					</div>
					<div className="mainitem">
						<div className="mainitem-otsikko">Menneet tapahtumat:</div>
							<TapahtumaLista 
								tapahtumat={tapahtumaListat?.pastEvents ?? null}
								setOverlay={setOverlayVisible}
								setClickedEvent={setClickedEvent}
								setClickedEvents={setClickedEvents}
							/>
					</div>
				</div>
				<div className="rightarea" />
			</div>
		</main>
	)
}

export default Koti;