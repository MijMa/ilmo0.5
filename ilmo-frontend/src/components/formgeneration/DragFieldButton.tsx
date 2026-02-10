import dragiconUrl from "assets/images/DragIconPlain.svg";
import dragiconDIsabledUrl from "assets/images/minusBlack.png";

interface dragfieldbuttonprops {
    fieldIndex: number;
    className?: string;
    setZindex: React.Dispatch<React.SetStateAction<number>>;
    setPointerEvents: React.Dispatch<React.SetStateAction<React.CSSProperties["pointerEvents"]>>,
    setDraggedIndex: React.Dispatch<React.SetStateAction<number | undefined>>,
    handleBlur: (event: FocusEvent) => void;
    disabled?: boolean;
}

const handleDragStart = ({fieldIndex, setZindex, setPointerEvents, setDraggedIndex, handleBlur}: dragfieldbuttonprops) => {
    setPointerEvents("all");
    setDraggedIndex(fieldIndex -1) //Fieldindex from createEditablefields starts at 1
    setZindex(1);

    //Mouseleave function is in src/utils folder
    window.addEventListener("blur", handleBlur);
}

const DragFieldButton: React.FC<dragfieldbuttonprops> = ({
    fieldIndex,
    className,
    setZindex,
    setPointerEvents,
    setDraggedIndex,
    handleBlur,
    disabled,
}) => {

    return(
        <>
            <button 
                className={className ? "draggable" + " " + className : "draggable"}
                role="button"
                
                onDragStart={() => disabled ? 
                    {} :
                    handleDragStart({fieldIndex, setZindex, setPointerEvents, setDraggedIndex, handleBlur})}
                >

                {disabled ? 
                    <img src={dragiconDIsabledUrl} className="fieldicon"></img> :
                    <img src={dragiconUrl} className="fieldicon"></img>
                }
            </button>
        </>
    )
}

export default DragFieldButton;
