
import "src/styles/components/formcreation/createorderingbounds.css";
import { useEffect, useState } from "react";
import { Ilmoittautumislomake } from "src/types/form-types";
import { handleShowDropLocation } from "src/handlers/visual/handleShowDropLocation";
import { handleHideDropLocation } from "src/handlers/visual/handleHideDropLocation";
import { reorderFields } from "src/utils/reorderFields";
import { handleBottomDrop, handleDrop, handleUpperDrop } from "src/handlers/formHandlers/handleDrops";

interface createorderingboundsprops {
    state: Ilmoittautumislomake,
    setState: React.Dispatch<React.SetStateAction<Ilmoittautumislomake>>,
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
        requestAnimationFrame(() => { //Slow javaScript microtask queue by one cycle, so rects correlate to finished clamps
            const handleResize = () => {
                //find all direct children of element with class inner-formconstruction-container
                const fields4bounds = document.querySelectorAll(".inner-formconstruction-container > *:not(.form-header)");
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
        })
    }, [state.fields]);

    function debounce(func: (...args: unknown[]) => void, delay: number) {
        let timer: ReturnType<typeof setTimeout>;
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
                onPointerUp={() => setZindex(-1)}
                onClick={() => setZindex(-1)}
            />
            {boundingRects.map((_: {[key: string]: any}, index: number) => {
                if (index == 0 || index == 1) return;
                else 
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
                            onPointerUp={() => handleUpperDrop(
                                index,
                                draggedIndex,
                                reorderFields,
                                state,
                                setState,
                                setZindex,
                                handleBlur,
                            )}
                            onPointerMove={(event) => handleShowDropLocation(event, "aboveline")} //Note, event.preventdefault
                            onPointerLeave={(event) => handleHideDropLocation(event, "aboveline")}
                            onClick={() => setZindex(-1)}
                        >

                        </div>
                        <div
                            className="middleorderingbound"
                            style={{
                                width: boundingRects[index].width,
                                height: "60%",
                                pointerEvents: pointerEvents,
                                zIndex: zindex,
                            }}
                            onPointerUp={() => handleDrop(
                                index,
                                draggedIndex,
                                reorderFields,
                                state,
                                setState,
                                setZindex,
                                handleBlur,
                            )}
                            onPointerMove={(event) => handleShowDropLocation(event, "hilight")} //Note, event.preventdefault
                            onPointerLeave={(event) => handleHideDropLocation(event, "hilight")}
                            onClick={() => setZindex(-1)}
                        >
                                
                        </div>
                        <div 
                            className="lilorderingbound2"
                            style={{
                                width: boundingRects[index].width,
                                height: "20%",
                                pointerEvents: pointerEvents,
                                zIndex: zindex,
                            }}
                            onPointerUp={() => handleBottomDrop(
                                index,
                                draggedIndex,
                                reorderFields,
                                state,
                                setState,
                                setZindex,
                                handleBlur,
                            )}
                            onPointerMove={(event) => handleShowDropLocation(event, "belowline")} //Note, event.preventdefault
                            onPointerLeave={(event) => handleHideDropLocation(event, "belowline")}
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