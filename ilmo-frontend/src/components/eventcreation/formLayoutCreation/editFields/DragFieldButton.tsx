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
    setPointerEvents("all"); //To make sure that the ordering bounds register pointer events
    setDraggedIndex(fieldIndex -1) //Fieldindex from createEditablefields starts at 1
    setZindex(1);

    //Mouseleave function is in formconstruction, sets z index to -1 to hide orderingbounds(called on drag buttons)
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
                onPointerDown={(e) => disabled ? 
                    {} :
                    (
                        handleDragStart({fieldIndex, setZindex, setPointerEvents, setDraggedIndex, handleBlur}),
                        e.currentTarget.releasePointerCapture(e.pointerId) //Required so that pointer can move to other move targets
                    )
                }
                >

                {disabled ? 
                    <img src={dragiconDIsabledUrl} className="fieldicon" draggable={false}></img> :
                    <img src={dragiconUrl} className="fieldicon" draggable={false}></img>
                }
            </button>
        </>
    )
}

export default DragFieldButton;
