type handleChangeStateType = (
    path: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setstate: React.Dispatch<React.SetStateAction<any>>,
    index?: string, //Index of a radio button label input if we're dealing with a radio input
) => void;

//Generic change state handler that uses a path variable to access an object
/** * Note, first key is irrelevant in the property tree. */
const handleChangeForm: handleChangeStateType = (path, e, setState, index) => {
    setState((prev: any) => {
        const clone = structuredClone(prev);
        const keys = path.split(".").concat("label");
        if (index) keys.push(index); //Index of a radio button label input is added when given
        
        let obj = clone;

        //Loop runs if there are more than 1 key. Loop makes obj a subobject in object tree
        //NOTE, starts from the second key, first key is just for explicit path naming aka (state.firstkey)
        for (let i = 1; i < (keys.length - 1); i++) {
            obj = obj[String(keys[i])];
        }
        
        obj[String(keys[keys.length - 1])] = e.target.value;
        return clone;
    });
};

export { handleChangeForm };
