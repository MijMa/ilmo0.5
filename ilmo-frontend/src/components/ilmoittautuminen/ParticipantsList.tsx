import "src/styles/components/smallUI/participantslist.css"
import { ParticipantCounts } from "src/types/participant-types";

interface participantslistprops {
    participants: string[] | null,
    participantCount: ParticipantCounts | null,
}

/* Tän täytyy näyttää pehmeemmältä, ystävällisemmältä */
const ParticipantsList: React.FC<participantslistprops> = ({ participants, participantCount }) => {
    const max = participantCount?.maxParticipants ?? null;
    const maxReserve = participantCount?.maxReserveParticipants ?? null;
    // Names come in sign-up order, so the first max names are in the quota and the rest are reserves
    const enrolled = max === null ? (participants ?? []) : (participants ?? []).slice(0, max);
    const reserves = max === null ? [] : (participants ?? []).slice(max);

    return(
        <section className="enrollment-participants-main">
            <header className="enrollment-main-header">Osallistujat</header>
            <div className="signup-participants-container">
                <div className="signed-up-container">
                    <header className="enrolled-header">
                        Ilmoittautuneet {participantCount?.participants}/{max}
                    </header>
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
                {maxReserve !== null && max !== null &&
                    <div className="on-reserve-container">
                        <div className="on-reserve-header">
                            {/* The count comes from the stream, so it stays live unlike the names */}
                            Varasijalla {participantCount?.reserveParticipants}/{maxReserve}
                        </div>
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