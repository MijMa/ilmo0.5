
import "src/styles/components/smallUI/infobutton.css"
import "@fontsource/inter/400.css";
import { useEffect, useState } from "react";
import infoIconURL from "assets/images/Info-ikoni.svg";
import infoPressedIconURL from "assets/images/Info-ikoni-painettu.svg";
import { placeInBounds } from "./placeInBounds";

type infoButtonProps = {
    infoText: string
}

// A tooltip element with customizable text
export const InfoButton: React.FC<infoButtonProps> = ({infoText}) => {
    //having both visible and pressed enables hover and toggle behaviour
    const [pressed, setPressed] = useState(false);
    const [visible, setVisible] = useState(false);
    //mounted keeps the bubble from messing with screen readers and the mouse
    const [mounted, setMounted] = useState(false)
    const iconURL = pressed ? infoPressedIconURL : infoIconURL;
    const handleBubbleRef = (node: HTMLDivElement | null) => { //callback ref, running a function on mount
        if (!node) return;
        placeInBounds(node); //than we get to run the function on the first render
    };

    useEffect(() => {
        if (visible || pressed) {
            setMounted(true);
        } else { //Remove element from DOM after a delay and remove listener
            const t = setTimeout(() => setMounted(false), 800); // match CSS duration
            return () => clearTimeout(t);
        }
    }, [visible, pressed]);

    return (
        <div className="infobutton-container">
            <img 
                className="infobutton-image"
                src={iconURL}
                title="lisätietoa päivämääristä"
                alt="lisätietoa päivämääristä"
                onClick={() => setPressed(!pressed)}
                onPointerMove={() => setVisible(true)}
                onPointerLeave={() => setVisible(false)}
            />
            {
            (mounted) &&
                <div 
                    className={"infobutton-bubble-container fade-in" + (visible || pressed ? " show" : " hide")}
                    ref={handleBubbleRef}
                >
                    <p className="infobutton-bubble-ptag">{infoText}</p>
                </div>
            }
        </div>
    )
}