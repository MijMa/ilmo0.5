import "src/styles/components/smallUI/participantslist.css"

interface participantslistprops {
    participants: string[] | null,
    participantCount: (number | null)[],
    reserveEnabled: boolean,
}

/* Tän täytyy näyttää pehmeemmältä, ystävällisemmältä */
const ParticipantsList: React.FC<participantslistprops> = ({ participants, participantCount, reserveEnabled }) => {
    const max = participantCount[1];
    // Names come in sign-up order, so the first max names are in the quota and the rest are reserves
    const enrolled = max === null ? (participants ?? []) : (participants ?? []).slice(0, max);
    const reserves = max === null ? [] : (participants ?? []).slice(max);
    const reserveLimit = max === null ? 0 : Math.ceil(max / 2); // same rule as the backend

    return(
        <section className="enrollment-participants-main">
            <header className="enrollment-main-header">Osallistujat</header>
            <div className="signup-participants-container">
                <div className="signed-up-container">
                    <header className="enrolled-header">Ilmoittautuneet {participantCount[0]}/{participantCount[1]} </header>
                    <div className="enrolled-names"></div>
                    {
                    enrolled.length ?
                        enrolled.map((item, i) => {
                            return(
                                <div className="enrolledblock" key={i}>
                                    <p className="enrolledname">{item}</p>
                                    <p className="enrolledporg">Asteriski ry</p>
                                </div>
                            )
                        })
                    : <div className="enrolledblock"></div>
                    }
                </div>
                {reserveEnabled && max !== null &&
                    <div className="on-reserve-container">
                        <div className="on-reserve-header">Varasijalla {reserves.length}/{reserveLimit}</div>
                        <div className="on-reserve-names">
                            {reserves.map((item, i) => {
                                return(
                                    <div className="reservedblock" key={i}>
                                        <p className="enrolledname">{item}</p>
                                        <p className="enrolledporg">Asteriski ry</p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                }
            </div>
        </section>
    )
}

export default ParticipantsList