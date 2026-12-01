

type GetObjectByStatePathType = (
    state: Record<string, any>,
    statePath: string,
) => string[];

const getObjectByStatePath: GetObjectByStatePathType = (state, statePath) => {
    const tempstate = window.structuredClone(state);
    const keys = statePath.split(".");

    let obj = tempstate as any; //Here we circumvent having to type each key as key of osallistuja;
    
    //Loop runs if there are more than 1 key. Loop makes obj a subobject in object tree
    //NOTE, starts from the second key, first key is just for explicit path naming aka (state.firstkey)
    for (let i = 1; i < (keys.length - 1); i++) {
        obj = obj[String(keys[i])];
    }

    return(obj[String(keys[keys.length - 1])]);
};

export { getObjectByStatePath };