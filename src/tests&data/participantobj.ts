import { osallistuja } from "src/types/participant-types"

//State object that represents event participant's signup data
const emptyParticipant: osallistuja = {
    id: "",
    formId: "",
    name: "",
    userEmail: "",
    answers: []
}

export { emptyParticipant }
