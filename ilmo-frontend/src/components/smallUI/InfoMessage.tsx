import { useEffect, useState } from "react";
import "src/styles/components/smallUI/infomessage.css";

interface infoMessageTypes {
    message: string;
    color?: string;
}

const InfoMessage: React.FC<infoMessageTypes> = ({message, color = "grey"}) => {
    const [classes, setClasses] = useState("infomessage-container entering");

    useEffect(() => {
        const fadeIn = setTimeout(() => {
          setClasses("infomessage-container show");
        }, 10); // let the initial transform apply

        const fadeOut = setTimeout(() => {
            setClasses("infomessage-container");
        }, 2500);

        const disappear = setTimeout(() => {
            setClasses("infomessage-container hide");
        }, 2500 + 400);

        return () => {
            clearTimeout(fadeIn);
            clearTimeout(fadeOut);
            clearTimeout(disappear);
          };
    }, []);

  return (
    <div 
    style={{"backgroundColor": color}}
    className={classes}
    onClick={() => setClasses("infomessage-container hide")}
    >
      {message}
    </div>
  );
};

export default InfoMessage;
