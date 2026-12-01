import { MouseEventHandler, useState, useEffect } from "react";
import 'src/styles/components/smallUI/formbutton.css'

interface buttonprops {
    buttontext: string,
    className: string,
    onClick: MouseEventHandler<HTMLButtonElement> | undefined
    loading: boolean;
}

const LoadingButton: React.FC<buttonprops> = ({loading, ...props}) => {
    const [dots, setDots] = useState("");
    useEffect(() => {
        if (!loading) {
            setDots("");
            return;
        }

        const interval = setInterval(() => {
            setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
        }, 300); // tweak timing to your liking

        return () => clearInterval(interval);
    }, [loading]);

    return (
        <button {...props}>
            {
                loading ? `Lähetetään${dots}` :
                props.buttontext
            }
        </button>
    )
}

export default LoadingButton;