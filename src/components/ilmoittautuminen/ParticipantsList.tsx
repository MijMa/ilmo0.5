import "src/styles/smallUI/participantslist.css"

interface participantslistprops {
    participants: { name: string }[] | null,
    participantCount: (number | null)[],
}

/* Tän täytyy näyttää pehmeemmältä, ystävällisemmältä */
const ParticipantsList: React.FC<participantslistprops> = ({ participants, participantCount }) => {
    return(
        <section className="enrollment-participants-main">
            <header className="enrollment-main-header">Osallistujat</header>
            <div className="signup-participants-container">
                <div className="signed-up-container">
                    <header className="enrolled-header">Ilmoittautuneet {participantCount[0]}/{participantCount[1]} </header>
                    <div className="enrolled-names"></div>
                    {
                    participants?.length ? 
                        participants.map((item, i) => {
                            return(
                                <div className="enrolledblock" key={i}>
                                    <p className="enrolledname">{item.name}</p>
                                    <p className="enrolledporg">Asteriksi</p>
                                </div>
                            )
                        })
                    : <div className="enrolledblock"></div>
                    }
                </div>
                <div className="on-reserve-container">
                    <div className="on-reserve-header">Varasijalla 0/0</div>
                    <div className="on-reserve-names">
                        {/* <div className="reservedblock">
                            <p className="enrolledname">
                            
                            </p>
                            <p className="enrolledporg">Asteriksi</p>
                        </div> */}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ParticipantsList