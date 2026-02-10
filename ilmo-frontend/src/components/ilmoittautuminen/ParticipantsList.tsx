
interface participantslistprops {
    participants: { name: string }[] | null
}

/* Tän täytyy näyttää pehmeemmältä, ystävällisemmältä */
const ParticipantsList: React.FC<participantslistprops> = ({ participants }) => {
    return(
        <div className="form-participants-container">
            <header className="form-header">Ilmoittautuneet käyttäjät</header>
                {
                participants?.length ? 
                    participants.map((item, i) => {
                        return(
                            <div className="enrolledblock" key={i}>{item.name}</div>
                        )
                    })
                : <div className="enrolledblock">No participants yet</div>
                }
            </div>
    )
}

export default ParticipantsList