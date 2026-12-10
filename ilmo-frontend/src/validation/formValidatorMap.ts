import { inputValidators } from "./inputValidators";

type FormValidateType = (
  value: string,
  validators: string[],
  statePath: string,
  setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
) => void;

//Loops that use all given validators per field and insert one error per field into errorstate
export const formValidatorMap: FormValidateType = (
    value, validators, statePath, setErrorState
) => {
    //Results of each validation loop cycle
    const results = validators.map(() => //Run all the validators given on a field component against the field's value
        inputValidators["formRequired" as keyof typeof inputValidators](value) //NOTE, ALWAYS uses this validator
    );

    //Loopataan läpi tost listast ja jos löytyy errorii niin näytetään yksi (kentässä), 
    // ja jätetään loput sikseen
    for (const result of results) {
        if (!result) return;
        if (result.success) {
            setErrorState(prev => {
                const {[statePath]: _, ...rest} = prev; //clear possible errors on successful validate
                return rest;
            }) 
            //Continue, only exits when all results are successful
        } else {
            setErrorState(prev => {
                return {...prev, [statePath]: results[0]?.error?.issues[0].message} // we only want a single message, others can stay
            })
            return; //Exit the loop
        };
    }
}