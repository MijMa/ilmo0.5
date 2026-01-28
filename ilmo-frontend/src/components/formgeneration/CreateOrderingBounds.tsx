
import "src/styles/formcreation/createorderingbounds.css";
import { useEffect, useState } from "react";
import { ilmoittautumislomake } from "src/types/form-types";
import { handleShowDropLocation } from "src/handlers/visual/handleShowDropLocation";
import { handleHideDropLocation } from "src/handlers/visual/handleHideDropLocation";
import { reorderFields } from "src/utils/reorderFields";
import { handleBottomDrop, handleDrop, handleUpperDrop } from "src/utils/handleDrops";

interface createorderingboundsprops {
    state: ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<ilmoittautumislomake>>,
    zindex: number;
    setZindex: React.Dispatch<React.SetStateAction<number>>;
    pointerEvents: React.CSSProperties["pointerEvents"];
    draggedIndex: number | undefined;
    handleBlur: (event: FocusEvent) => void;
}

const CreateOrderingBounds: React.FC<createorderingboundsprops> = ({
    state,
    setState,
    zindex,
    setZindex,
    pointerEvents,
    draggedIndex,
    handleBlur,
}) => {

    const [boundingRects, setBoundingRects] = useState<Record<string, any>>([]);

    //This part is for resizing adjustments on treshold areas, consider turning into util
    useEffect(() => {
        const handleResize = () => {
            const fields4bounds = document.querySelectorAll(".formconstruction-3 > *:not(.form-header)");
            const boundingRects = [...fields4bounds].map((el) => {
                const xd = el.getBoundingClientRect();
                const topwithScroll = xd.top + window.scrollY;
                //getBoundingRects palauttaa objektin getterejä, getterit ei kelpaa sellaisenaan joten:
                return {
                    top: topwithScroll, 
                    left: xd.left, 
                    width: xd.width, 
                    height: xd.height,
                };
            });
            setBoundingRects(boundingRects);
        };
        
        // Call handleResize on mount, not just on listener
        handleResize();
        const debouncedResize = debounce(handleResize, 200); // Delay resize handling
        window.addEventListener("resize", debouncedResize);    
        return () => window.removeEventListener("resize", debouncedResize);
    }, [state.fields]);

    function debounce(func: (...args: unknown[]) => void, delay: number) {
        let timer: NodeJS.Timeout;
        return (...args: unknown[]) => {
            clearTimeout(timer);
            timer = setTimeout(() => func(...args), delay);
        };
    }

    return(
        boundingRects ?
        <>
            <div className="orderingbounds-background"
                style={{
                    pointerEvents: pointerEvents,
                    zIndex: zindex
                }}
                onDrop={() => setZindex(-1)}
                onDragOver={(event) => event.preventDefault()}
                onClick={() => setZindex(-1)}
            />
            {boundingRects.map((element: {[key: string]: any}, index: number) => {
                return (
                    <div
                        key={index}
                        className="orderingbound"
                        style={{
                            top: boundingRects[index].top, 
                            left: boundingRects[index].left,
                            width: boundingRects[index].width,
                            height: boundingRects[index].height,
                        }}
                    >
                        <div
                            className="lilorderingbound1"
                            style={{
                                width: boundingRects[index].width,
                                height: "20%",
                                pointerEvents: pointerEvents,
                                zIndex: zindex,
                            }}
                            onDrop={(event) => handleUpperDrop(
                                index,
                                draggedIndex,
                                reorderFields,
                                state,
                                setState,
                                setZindex,
                                handleBlur,
                            )}
                            onDragOver={(event) => handleShowDropLocation(event, "aboveline")} //Note, event.preventdefault
                            onDragLeave={(event) => handleHideDropLocation(event, "aboveline")}
                            onClick={() => setZindex(-1)}
                        >

                        </div>
                        <div
                            className="lilorderingbound2"
                            style={{
                                width: boundingRects[index].width,
                                height: "60%",
                                pointerEvents: pointerEvents,
                                zIndex: zindex,
                            }}
                            onDrop={(event) => handleDrop(
                                index,
                                draggedIndex,
                                reorderFields,
                                state,
                                setState,
                                setZindex,
                                handleBlur,
                            )}
                            onDragOver={(event) => handleShowDropLocation(event, "hilight")} //Note, event.preventdefault
                            onDragLeave={(event) => handleHideDropLocation(event, "hilight")}
                            onClick={() => setZindex(-1)}
                        >
                                
                        </div>
                        <div 
                            className="lilorderingbound3"
                            style={{
                                width: boundingRects[index].width,
                                height: "20%",
                                pointerEvents: pointerEvents,
                                zIndex: zindex,
                            }}
                            onDrop={(event) => handleBottomDrop(
                                index,
                                draggedIndex,
                                reorderFields,
                                state,
                                setState,
                                setZindex,
                                handleBlur,
                            )}
                            onDragOver={(event) => handleShowDropLocation(event, "belowline")} //Note, event.preventdefault
                            onDragLeave={(event) => handleHideDropLocation(event, "belowline")}
                            onClick={() => setZindex(-1)}
                        >
                            
                        </div>
                    </div>
                )
            })}
        </>
        : null
    );
}

export default CreateOrderingBounds;