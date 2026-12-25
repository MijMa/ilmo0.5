import headerEllipsiURL from "assets/images/header-ellipsi.svg";
import headerTippaURL from "assets/images/headertippa.svg";
import downwardArrowURL from "assets/images/navbtn-downward.png";
import upwardArrowURL from "assets/images/navbtn-upward-arrow.png";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "src/styles/components/smallUI/navbar.css";
import FormButton from "./FormButton";
import { config } from "src/envconfig";

type SmallNavbarProps = {
    links: string[];
    linktexts: string[];
}

const SmallNavbar: React.FC<SmallNavbarProps> = ({links, linktexts}) => {
    const [dropdownactive, setDropdownactive] = useState(false);
    const navigate = useNavigate();
    
    return (
        <div className="navbar-main">
            <div className="navbar-wrapper">
                <div className="navbar-item">
                    <img src={headerEllipsiURL} className="navbar-oval"></img>
                </div>
                <div className="navbar-item">
                    <p className="nappi-ikonicredit">icon credit: Freepik @flaticon.com</p>
                    {/* Link wrapper gives the right-click menu "open in new tab" (as in overlay).
                        Left click is handled by the button; tabIndex -1 keeps one tab stop. */}
                    <a
                        href={config.VITE_FRONTEND_PATH_ADMIN}
                        className="navbar-link"
                        tabIndex={-1}
                        onClickCapture={(e) => e.preventDefault()} //button's onClick navigates
                    >
                        <FormButton
                            className="navbarnappi"
                            onClick={() => navigate(config.VITE_FRONTEND_PATH_ADMIN)}
                            buttontext="Takaisin alkuun"
                        />
                    </a>
                </div>
                <div className="navbar-item">
                    <img src={headerTippaURL} className="navbar-drop"></img>
                </div>
                <div className="navbar-item">
                    <FormButton
                        className="navbarnappi"
                        onClick={() => setDropdownactive(!dropdownactive)}
                        children={dropdownactive ? 
                            <img src={upwardArrowURL} className="luo-tapahtuma-buttonicon active"></img> :
                            <img src={downwardArrowURL} className="luo-tapahtuma-buttonicon"></img>
                        }
                        buttontext="Muut toiminnot"
                    />
                    {dropdownactive ?
                        <nav className="navbar-dropdown-container">
                            {links.map((link, key) => {
                                return (
                                    <Link to={link} className="navbar-dropdown-item-container" key={key}>
                                        <div className="navbar-dropdown-item">{linktexts[key]}</div>
                                    </Link>
                                )
                            })}
                        </nav> : <></>
                    }
                </div>
                <div className="navbar-item">
                    <img src={headerEllipsiURL} className="navbar-oval"></img>
                </div>
            </div>
        </div>
    )
}

export default SmallNavbar;