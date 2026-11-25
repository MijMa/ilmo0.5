import headerEllipsiURL from "assets/images/header-ellipsi.svg";
import headerTippaURL from "assets/images/headertippa.svg";
import downwardArrowURL from "assets/images/navbtn-downward.png";
import upwardArrowURL from "assets/images/navbtn-upward-arrow.png";
import findIconURL from "assets/images/findIcon.png";
import plusIconURL from "assets/images/plusicon.png";
import "src/styles/components/smallUI/navbar.css";

import { useState } from "react";

type KotiNavbarProps = {
    links: string[];
    linktexts: string[];
    setShowCreation: React.Dispatch<React.SetStateAction<boolean>>;
    setShowSearchbar: React.Dispatch<React.SetStateAction<boolean>>;
}

export const KotiNavbar: React.FC<KotiNavbarProps> = ({links, linktexts, setShowCreation, setShowSearchbar}) => {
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
                        onClick={() => setShowCreation(prev => !prev)}>
                        <img src={plusIconURL} className="luo-tapahtuma-buttonicon"></img>Luo tapahtuma
                    </button>
                </div>
                <div className="navbar-item">
                    <img src={headerTippaURL} className="navbar-drop"></img>
                </div>
                <div className="navbar-item">
                    <p className="nappi-ikonicredit">icon credit: Freepik @flaticon.com</p>
                    <button className="navbarnappi pikkunappi" role="button"
                        onClick={() => setShowSearchbar(prev => !prev)}>
                        <img src={findIconURL} className="luo-tapahtuma-buttonicon"></img>Etsi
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