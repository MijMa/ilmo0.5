import headerEllipsiURL from "assets/images/header-ellipsi.svg";
import headerTippaURL from "assets/images/headertippa.svg";
import downwardArrowURL from "assets/images/navbtn-downward.png";
import upwardArrowURL from "assets/images/navbtn-upward-arrow.png";
import { useState } from "react";
import "src/styles/components/smallUI/navbar.css";

type SmallNavbarProps = {
    links: string[];
    linktexts: string[];
}

const SmallNavbar: React.FC<SmallNavbarProps> = ({links, linktexts}) => {
    const [dropdownactive, setDropdownactive] = useState(false);
    
    return (
        <div className="navbar-main">
            <div className="navbar-wrapper">
                <div className="navbar-item">
                    <img src={headerEllipsiURL} className="navbar-oval"></img>
                </div>
                <div className="navbar-item">
                    <p className="nappi-ikonicredit">icon credit: Freepik @flaticon.com</p>
                    <button className="navbarnappi" role="button" 
                        onClick={
                            () => window.location.href = import.meta.env.VITE_FRONTEND_PATH_ADMIN
                        }
                    >
                        Takaisin alkuun
                    </button>
                </div>
                <div className="navbar-item">
                    <img src={headerTippaURL} className="navbar-drop"></img>
                </div>
                <div className="navbar-item">
                    <button className="navbarnappi" role="button"
                    onClick={() => setDropdownactive(!dropdownactive)}>
                        {dropdownactive ? 
                            <img src={upwardArrowURL} className="luo-tapahtuma-buttonicon active"></img> :
                            <img src={downwardArrowURL} className="luo-tapahtuma-buttonicon"></img>
                        }
                            Muut toiminnot
                    </button>
                    {dropdownactive ?
                        <nav className="navbar-dropdown-container">
                            {links.map((link, key) => {
                                return (
                                    <a href={link} className="navbar-dropdown-item-container" key={key}>
                                        <div className="navbar-dropdown-item">{linktexts[key]}</div>
                                    </a>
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