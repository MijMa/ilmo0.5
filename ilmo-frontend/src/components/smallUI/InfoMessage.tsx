import { useEffect, useState } from "react";
import "src/styles/smallUI/infomessage.css";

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
            setClasses("infomessage-container hide");
        }, 2500);

        return () => {
            clearTimeout(fadeIn);
            clearTimeout(fadeOut);
          };
    }, []);

  return (
    <div style={{"backgroundColor": color}} className={classes}>
      {message}
    </div>
  );
};

export default InfoMessage;
