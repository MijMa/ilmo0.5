

type handleChangeStateLabelType = (
    path: string,
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setState: React.Dispatch<React.SetStateAction<any>>,
) => void;

const handleChangeStateLabel: handleChangeStateLabelType = (path, e, setState) => {
    setState((prev: any) => {
        const clone = structuredClone(prev);
        const keys = path.split(".").concat(["label", "0"]); //Lisään nollan koska käytös vaan radion ryhmän otsikos

        let obj = clone;

        //Loop runs if there are more than 1 key. Loop makes obj a subobject in object tree
        for (let i = 1; i < (keys.length - 1); i++) {
            obj = obj[String(keys[i])];
        }

        obj[String(keys[keys.length - 1])] = e.target.value;
        return clone;
    });
};

export { handleChangeStateLabel };
