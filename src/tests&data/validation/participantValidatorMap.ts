import { inputValidators } from "./inputValidators";

type ParticipantValidateType = (
  value: string,
  validators: string[],
  statePath: string,
  setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
) => void;

//This divide between form and participant validation mappers is currently redundant
//  as both map trough the validators given in ./inputValidators.ts
//Likely caused by my own lacking understanding of validators when writing this,
//  still, the structure can be expanded on in the future so leaving it up
export const participantValidatorMap: ParticipantValidateType = (
    value, validators, statePath, setErrorState
) => {
    //Results of each validation loop cycle
    const results = validators.map((validatorString, _) => 
        inputValidators[validatorString as keyof typeof inputValidators](value)
    );

    //Loopataan läpi tost listast ja jos löytyy errorii niin näytetään yksi, ja jätetään loput sikseen
    for (const result of results) {
        if (!result) return;
        if (result.success) {
            setErrorState(prev => {
                const {[statePath]: _, ...rest} = prev;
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