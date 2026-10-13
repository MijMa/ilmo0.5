import { useEffect } from "react";

type useUnmountInputType = (
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>,
    statePath: string, //Path to object in answers state
) => void;

//For clearing errors on subfields that have a validator attached
//When the subfield (which can be opened) is closed, it will clear it's errors from errorstate
export const useUnmountInput: useUnmountInputType = (setErrorState, statePath) => {
    useEffect(() => {
        return () => {
            //clear the field's possible errors from errorstate
            setErrorState((prev) => {
                const {[statePath]: _, ...rest} = prev; //computed property destructuring syntax
                return rest
            })
        }
    }, []) /*parentVal here breaks the validator as react does double renders on every input press*/
}             //Need to find a more elegant solution to clear the subfields' errorstate when transitioning in and out of render
