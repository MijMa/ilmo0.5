import { osallistuja } from "src/types/participant-types"

//State object that represents event participant's signup data
//Note that only every form INPUT field has a matching answers field, titles and text tags are not reflected in answers structure
const emptyParticipant: osallistuja = {
    id: "",
    formId: "",
    name: "",
    userEmail: "",
    hasAttended: false,
    answers: []
}

export { emptyParticipant }
