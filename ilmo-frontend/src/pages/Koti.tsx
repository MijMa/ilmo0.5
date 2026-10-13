import "src/styles/koti.css";
import "src/styles/smallUI/admininput.css"
import "src/styles/smallUI/labels.css"
import "@fontsource/inter/400.css";
import asteriskilogoURL from "assets/images/asteriski-logo.png";
import plusIconURL from "assets/images/plusicon.png";
import "src/styles/smallUI/smallnavbar.css";
import headerEllipsiURL from "assets/images/header-ellipsi.svg";
import headerTippaURL from "assets/images/headertippa.svg";
import downwardArrowURL from "assets/images/navbtn-downward.png";
import upwardArrowURL from "assets/images/navbtn-upward-arrow.png";
import findIconURL from "assets/images/findIcon.png";

import { emptyEventListObj } from "src/tests&data/eventlistobj";
import { useEffect, useState } from "react";
import { TapahtumaLista } from "src/components/overlay/Tapahtumalista";
import { TapahtumaHaku } from "src/components/smallUI/TapahtumaHaku";
import EventCreation from "src/components/eventcreation/EventCreation";
import Overlay from "src/components/overlay/Overlay";
import { eventAmalgam } from "src/types/amalgamations";
import { handleLogout } from "src/auth/handlers/logout";
import { onReset } from "src/utils/onReset";
import { createTestTableData } from "src/utils/services/createTestTabledata";
import { UserInfo } from "src/components/smallUI/UserInfo";
import { fetchAdminData } from "src/utils/services/fetchAdminData";
import { Tapahtuma } from "src/types/event-types";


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
	const [dropdownactive, setDropdownactive] = useState(false);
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
						<div className="userinfo">
							<UserInfo/>
							{(isLocalDev || isDev) && <>
								<a
									href={import.meta.env.VITE_FRONTEND_PATH_LOGIN}
									className="koti-infotext" 
									onClick={(e) => handleLogout(e)}
								> 
									Kirjaudu ulos(ja poista state)
								</a>
								<br/>
								<a 
									href=""
									className="koti-infotext h" 
									style={{ marginRight: "1rem" }}
									onClick={(e) => onReset(e, setTapahtumaListat, setAllEvents)}
									> 
									Bobby Tables
								</a>
								<a 
									href=""
									className="koti-infotext h" 
									onClick={(e) => {
										createTestTableData(e, setAllEvents, setTapahtumaListat);
										fetchAdminData(setAllEvents, setTapahtumaListat, isLocalDev);
									}}
								> 
									Repopulate tables
								</a>
							</>}
						</div>
					</div>
				</header>
				<div className="leftarea" ></div>
				<div className="mainarea">
					<div className="navbar-main">
						<div className="navbar-wrapper">
							<div className="navbar-item">
								<img src={headerEllipsiURL} className="navbar-oval"></img>
							</div>
							<div className="navbar-item">
								<p className="nappi-ikonicredit">icon credit: Freepik @flaticon.com</p>
								<button className="navbarnappi" role="button" onClick={() => setShowCreation(!showCreation)}>
									<img src={plusIconURL} className="luo-tapahtuma-buttonicon"></img>Luo tapahtuma
								</button>
							</div>
							<div className="navbar-item">
								<img src={headerTippaURL} className="navbar-drop"></img>
							</div>
							<div className="navbar-item">
								<p className="nappi-ikonicredit">icon credit: Freepik @flaticon.com</p>
								<button className="navbarnappi pikkunappi" role="button" onClick={() => setShowSearchbar(!showSearchbar)}>
									<img src={findIconURL} className="luo-tapahtuma-buttonicon"></img>Etsi
								</button>
							</div>
							<div className="navbar-item">
								<img src={headerTippaURL} className="navbar-drop"></img>
							</div>
							<div className="navbar-item">
								<button className="navbarnappi" role="button"
								onClick={() => setDropdownactive(!dropdownactive)}>
									{dropdownactive ? 
										<img src={upwardArrowURL} className="luo-tapahtuma-buttonicon active"></img> :
										<img src={downwardArrowURL} className="luo-tapahtuma-buttonicon"></img>
									}
									 Muut toiminnot
								</button>
								{dropdownactive ?
									<nav className="navbar-dropdown-container">
										<a href="admin/allevents" className="navbar-dropdown-item-container">
											<div className="navbar-dropdown-item">Kaikki tapahtumat</div>
										</a>
										<a href="admin/lisaa-kayttaja" className="navbar-dropdown-item-container">
											<div className="navbar-dropdown-item">Lisää käyttäjiä</div>
										</a>
										<a href="admin/kayttajienhallinta" className="navbar-dropdown-item-container">
											<div className="navbar-dropdown-item">Käyttäjienhallinta</div>
										</a>
									</nav> : <></>
								}
							</div>
							<div className="navbar-item">
								<img src={headerEllipsiURL} className="navbar-oval"></img>
							</div>
						</div>
					</div>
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

					{showCreation && <div className="mainitem"><EventCreation/></div>}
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