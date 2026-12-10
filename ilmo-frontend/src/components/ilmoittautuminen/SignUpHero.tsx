import "src/styles/pages/ilmoittautuminen.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import placeiconURL from "assets/images/placeicon.svg"
import priceiconURL from "assets/images/priceicon.svg"
import calendariconURL from "assets/images/calendaricon.svg"
import alanuoliURL from "assets/images/alanuoliTapahtumaKuvaus.svg"
import ylanuoliURL from "assets/images/ylanuoliTapahtumaKuvaus.svg"

import { checkBannerImg } from "./checkBannerImg";
import { useState } from "react"
import { useIsWide } from "src/utils/hooks/useIsWide";
import { formatFinnishDate } from "src/utils/formatFinnishDate";
import { Tapahtuma } from "src/types/event-types";
import { ParticipantCounts } from "src/types/participant-types";

type SignUpHeroProps = {
    event: Tapahtuma | null,
    participantCount: ParticipantCounts | null,
}

export const SignUpHero: React.FC<SignUpHeroProps> = ({
    event,
    participantCount
}) => {

    const [descriptionToggle, setDescriptionToggle] = useState(false);
    const isWide = useIsWide();

    const showDescription = isWide || descriptionToggle;

    return (
        <section className="hero-container-signup">
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <div className="form-image-container">
               <img src={checkBannerImg(event?.bannerImgURL)} className="ilmokuva"></img>
            </div>
            <div className="event-details-signup">
                <div className="form-header-container">
                    <header className="ilmoittautuminen-form-header">
                        {event?.name}
                    </header>
                    <span className="participantnumber">
                            {participantCount
                                ? participantCount.participants + "/" + participantCount.maxParticipants
                                : ""}
                    </span>
                </div>
                <div className="descriptions-list-container">
                    <dl className="descriptions-list">
                        <div className="descriptions-divcontainer">
                            <div className="term&description-container">
                                <img className="description-icon" src={calendariconURL} alt="Tapahtuma-aika"/>
                                <div className="term&description-subcontainer">
                                    {isWide && 
                                    <dt className="description-term definition-black">
                                        Ajankohta
                                    </dt>}
                                    <dd className="description-definition definition-grey">{
                                        new Date(event?.startDate ?? "").toLocaleString("fi-FI", {
                                            dateStyle: "short",
                                            timeStyle: "short",
                                        }).replace(" klo ", ", ")
                                    }</dd>
                                </div>
                            </div>

                            <div className="term&description-container">   
                                <img className="description-icon" src={placeiconURL} alt="Tapahtuma-paikka"/>
                                <div className="term&description-subcontainer">
                                    {isWide && 
                                    <dt className="description-term definition-black">
                                        Paikka
                                    </dt>}
                                    <dd className="description-definition definition-grey">{event?.place}</dd>
                                </div>
                            </div>
                            
                            {(event?.price !== null) &&
                            <div className="term&description-container">   
                                <img className="description-icon" src={priceiconURL} alt="Tapahtuman hinta"/>
                                <div className="term&description-subcontainer">
                                    {isWide && 
                                    <dt className="description-term definition-black">
                                        Hinta:
                                    </dt>}
                                    <dd className="description-definition definition-grey">{event?.price + " "}€</dd>
                                </div>
                            </div>}

                            <div className="description-ilmoittautumisaika-container">
                                <div className="description-ilmoittautumisaika">
                                    <div className="description-icon"/>
                                    <div className="term&description-subcontainer">
                                        <dt 
                                            className={isWide ? "description-term definition-black" : "description-term definition-boldgrey"}
                                        >
                                            Ilmoittautuminen:
                                        </dt>
                                        <dd className="description-definition definition-grey">
                                            {formatFinnishDate(event?.signupStarts ?? "")} - {formatFinnishDate(event?.signupEnds ?? "")}
                                        </dd>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </dl>

                    <div className="event-description-container">
                        {showDescription ? (
                            <div>
                                <button 
                                    className="event-description-button"
                                    onClick={() => setDescriptionToggle(!descriptionToggle)}
                                >
                                    Pienennä
                                    <img className="event-description-toggle" src={ylanuoliURL} />
                                </button>
                                <p className="ilmoittautuminen-infotext">
                                    {event?.description}
                                </p>
                            </div>
                        ) : (
                            <div>
                                <button 
                                    className="event-description-button"
                                    onClick={() => setDescriptionToggle(!descriptionToggle)}
                                >
                                    Lue kuvaus
                                    <img className="event-description-toggle" src={alanuoliURL} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}