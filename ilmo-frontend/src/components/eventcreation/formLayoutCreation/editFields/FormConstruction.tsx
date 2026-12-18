import { useState } from 'react';
import CreateEditableFields from 'src/components/eventcreation/formLayoutCreation/editFields/CreateEditableFields';
import CreateOrderingBounds from 'src/components/eventcreation/formLayoutCreation/orderingbounds/CreateOrderingBounds';
import { Ilmoittautumislomake } from 'src/types/form-types';


interface formconstructionprops {
    state: Ilmoittautumislomake;
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>;
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
}

//Vaihda asettelucontainerit nimeltä form-construction tyyliin nimeksi form creation container -? TODO
const FormConstruction: React.FC<formconstructionprops> = ({state, setState, errorState, setErrorState}) => {
    // Accepts 1, 0 and -1 which are immediately used for rendering
    const [zindex, setZindex] = useState<number>(-1);
    const [pointerEvents, setPointerEvents] = useState<React.CSSProperties["pointerEvents"]>("none");
    const [draggedIndex, setDraggedIndex] = useState<number | undefined>(undefined);
    const handleBlur = () => setZindex(-1);

    return(
        <>
            <CreateOrderingBounds state={state} 
                setState={setState} 
                zindex={zindex} 
                setZindex={setZindex}
                pointerEvents={pointerEvents}
                draggedIndex={draggedIndex}
                handleBlur={handleBlur}
            />
            <div className="inner-formconstruction-container">
                <header className="form-header">Lomakkeen Rakenne</header>
                <CreateEditableFields state={state}
                    setState={setState}
                    setZindex={setZindex}
                    errorState={errorState}
                    setErrorState={setErrorState}
                    setPointerEvents={setPointerEvents}
                    setDraggedIndex={setDraggedIndex}
                    handleBlur={handleBlur}
                />
            </div>
        </>
    )
}

export default FormConstruction;