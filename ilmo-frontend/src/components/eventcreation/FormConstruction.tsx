import { useState } from 'react';
import CreateEditableFields from 'src/components/eventcreation/CreateEditableFields';
import CreateOrderingBounds from 'src/components/eventcreation/CreateOrderingBounds';
import { ilmoittautumislomake } from 'src/types/form-types';
import { mouseLeaveReset } from 'src/utils/mouseLeaveReset';

interface formconstructionprops {
    state: ilmoittautumislomake;
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>;
    errorState: Record<string, any>;
    setErrorState: React.Dispatch<React.SetStateAction<Record<string, any>>>
}

//Vaihda asettelucontainerit nimeltä form-construction tyyliin nimeksi form creation container -? TODO
const FormConstruction: React.FC<formconstructionprops> = ({state, setState, errorState, setErrorState}) => {
    // Accepts 1, 0 and -1 which are immediately used for rendering
    const [zindex, setZindex] = useState<number>(-1);
    const [pointerEvents, setPointerEvents] = useState<React.CSSProperties["pointerEvents"]>("none");
    const [draggedIndex, setDraggedIndex] = useState<number | undefined>(undefined);
    const handleBlur = () => mouseLeaveReset(setZindex); //Original function reference for efficient cleanup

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
                <header className="form-header">Rakenne: </header>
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