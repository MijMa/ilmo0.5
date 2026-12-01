

type handleChangeStateType = (
    path: string,
    value: any,
    setstate: React.Dispatch<React.SetStateAction<any>>,
) => void;

// Generic handler for changing state values by statepath
// requires passing the actual states setter function as an argument
//More efficient paradigm might be trough react state structural sharing, for now state is small enough though
export const handleChangeState: handleChangeStateType = (path, value, setState) => {
    
    setState((prev: any) => {
        const clone = structuredClone(prev);
        const keys = path.split(".");

        let obj = clone;

        //Loop runs if there are more than 1 key. Loop makes obj a subobject in object tree
        //NOTE, starts from the second key, first key is just for explicit path naming aka (state.firstkey)
        for (let i = 1; i < (keys.length - 1); i++) {
            obj = obj[String(keys[i])];
        };
        
        obj[String(keys[keys.length - 1])] = value;
        return clone;
    });
}