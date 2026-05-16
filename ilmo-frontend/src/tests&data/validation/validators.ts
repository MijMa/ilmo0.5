import { getSchemas } from "src/tests&data/validation/schema"
import { validatorMap } from "./validatorMap";

//Used for adding admins, not part of default validatorMap structure
export const validateUsername = async (
  value: string,
  setError: React.Dispatch<React.SetStateAction<string>>
): Promise<void> => {

  const schemas = await getSchemas()
  const result = schemas.usernameSchema.safeParse(value);
  result.error ? setError(result.error.issues[0].message) : setError("");
};
export const validatePassword = async (
    value: string,
    setError: React.Dispatch<React.SetStateAction<string>>
): Promise<void> => {
    const schemas = await getSchemas();
    const result = schemas.passwordSchema.safeParse(value);
    result.error ? setError(result.error.issues[0].message) : setError("");
};
//Used by kirjautuminen and adding admins, not part of default validatorMap structure
export const validateEmail = async (
    value: string,
    setError: React.Dispatch<React.SetStateAction<string>>
): Promise<void> => {
    const schemas = await getSchemas();
    const result = schemas.emailSchema.safeParse(value);
    result.error ? setError(result.error.issues[0].message) : setError("");
};

type FormValidateType = (
  value: string,
  validators: string[],
  statePath: string,
  setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
) => void;

export const formValidate: FormValidateType = (value, validators, statePath, setErrorState) => {
    //Results of each validation loop cycle
    const results = validators.map(() => 
        validatorMap["formRequired" as keyof typeof validatorMap](value) //NOTE, ALWAYS uses this validator
    );

    //Loopataan läpi tost listast ja jos löytyy errorii niin näytetään yksi, ja jätetään loput sikseen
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

export const participantValidate: FormValidateType = (value, validators, statePath, setErrorState) => {
    //Results of each validation loop cycle
    const results = validators.map((validatorString, _) => 
        validatorMap[validatorString as keyof typeof validatorMap](value)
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