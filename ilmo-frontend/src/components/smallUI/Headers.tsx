import asteriskilogo from "assets/images/asteriski-logo.png";
import "src/styles/components/smallUI/header.css"

interface BaseHeaderTypes {
    type?: string,
    additionalStyles?: string,
}

const BaseHeader: React.FC<BaseHeaderTypes> = ({type = "base", additionalStyles}) => {
    return (
        <>
            {(type === "base") &&
                <header className={"headerarea-baseheader" + " " + additionalStyles}>
                    <div className="headeritem">
                        <div className="logodiv">
                            <a className="logolink-baseheader" href="https://www.asteriski.fi">
                                <img className="headerlogo" src={asteriskilogo}></img>
                            </a>
                        </div>
                        <div className="titletext">Ilmo 0.5</div>
                    </div>
                </header>}
            {(type === "big") &&
                <header className={"headerarea" + " " + additionalStyles}>
                    <div className="headeritem">
                        <div className="logodiv">
                            <a className="logolink" href="https://www.asteriski.fi">
                                <img className="headerlogo" src={asteriskilogo}></img>
                            </a>
                        </div>
                        <div className="titletext">Ilmo 0.5</div>
                    </div>
                </header>}
            {(type === "minimal") && //Used in ilmoittautuminen
                <header className={"headerarea-baseheader" + " " + additionalStyles}>
                    <div className="headeritem">
                        <div className="logodiv">
                            <a className="logolink-baseheader" href="https://www.asteriski.fi">
                                <img className="headerlogo" src={asteriskilogo}></img>
                            </a>
                        </div>
                    </div>
                </header>}
        </>
    )
}

export default BaseHeader;