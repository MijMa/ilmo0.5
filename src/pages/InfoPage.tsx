import "src/styles/pages/ilmoittautuminen.css";
import "src/styles/pages/koti.css";
import "src/styles/pages/infopage.css";
import FormButton from "src/components/smallUI/FormButton";
import BaseHeader from "src/components/smallUI/Headers";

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
    		<BaseHeader/>

            <div className="form-container-infopage">
                <header className="infopage-header">{headerMessage}</header>
                <p className="infopage-infotext">{text1}</p>
                <p className="infopage-infotext">{text2}</p>
                {buttontext ?
                    <FormButton 
                        className="form-button form-button-green form-button-centered paddedbutton"
                        buttontext={buttontext}
                        onClick={() => buttonOnClick()}
                        size="stretch"
                    >
                    </FormButton>
                 : <></>}
            </div>
        </>
    )
}

export default IlmoPage;