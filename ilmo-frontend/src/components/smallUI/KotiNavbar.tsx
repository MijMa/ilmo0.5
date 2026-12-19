import headerEllipsiURL from "assets/images/header-ellipsi.svg";
import headerTippaURL from "assets/images/headertippa.svg";
import downwardArrowURL from "assets/images/navbtn-downward.png";
import upwardArrowURL from "assets/images/navbtn-upward-arrow.png";
import findIconURL from "assets/images/findIcon.png";
import plusIconURL from "assets/images/plusicon.png";
import "src/styles/components/smallUI/navbar.css";

import { useState } from "react";
import { Link } from "react-router-dom";
import FormButton from "./FormButton";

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
                    <FormButton
                        className="navbarnappi"
                        onClick={() => setShowCreation(prev => !prev)}
                        children={<img src={plusIconURL} className="luo-tapahtuma-buttonicon"></img>}
                        buttontext="Luo tapahtuma"
                    />
                </div>
                <div className="navbar-item">
                    <img src={headerTippaURL} className="navbar-drop"></img>
                </div>
                <div className="navbar-item">
                    <p className="nappi-ikonicredit">icon credit: Freepik @flaticon.com</p>
                    <FormButton
                        className="navbarnappi pikkunappi"
                        onClick={() => setShowSearchbar(prev => !prev)}
                        children={<img src={findIconURL} className="luo-tapahtuma-buttonicon"></img>}
                        buttontext="Etsi"
                    />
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