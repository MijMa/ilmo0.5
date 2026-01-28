import "src/styles/ilmoittautuminen.css";
import "src/styles/koti.css";
import "src/styles/infopage.css";
import asteriskilogo from "assets/images/asteriski-logo.png";
import FormButton from "src/components/smallUI/FormButton";

interface infoPage {
    headerMessage: string;
    text1?: string;
    text2?: string;
    buttontext?: string; 
    buttonOnClick?: () => void;
}

/*
    Ottaa vastaan kolme viestitekstiä, otsikon, infotekstin ja vapaaehtoisen toisen infotekstin
*/
const IlmoPage: React.FC<infoPage> = ({headerMessage, text1, text2, buttontext, buttonOnClick = () => {}}) => {
    
    return (
        <>
    		<header className="headerarea-infopage">
                <div className="headeritem">
                    <img className="headerlogo" src={asteriskilogo}></img>
                    <div className="titletext">Ilmo 0.5</div>
                </div>
            </header>

            <div className="form-container-infopage">
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <header className="infopage-header">{headerMessage}</header>
                <p className="infopage-infotext">{text1}</p>
                <p className="infopage-infotext">{text2}</p>
                {buttontext ?
                    <FormButton 
                        buttontext={buttontext} className="form-button form-button-centered"
                        onClick={() => buttonOnClick()}>
                    </FormButton>
                 : <></>}
            </div>
        </>
    )
}

export default IlmoPage;