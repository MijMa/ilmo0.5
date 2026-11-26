import asteriskilogo from "assets/images/asteriski-logo.png";

import "src/styles/components/smallUI/header.css"
import { UserInfo } from "./UserInfo";

interface BaseHeaderTypes {
    type?: string,
    additionalStyles?: string,
    props?: Record<string, any>; //Currently only for koti.tsx userinfo
}

const BaseHeader: React.FC<BaseHeaderTypes> = ({type = "base", additionalStyles, props}) => {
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
            {(type === "mainpage") && //Used in koti.tsx
            	<header className="headerarea">
					<div className="headeritem">
						<div className="logodiv">
							<a className="logolink" href="https://www.asteriski.fi">
								<img className="headerlogo" src={asteriskilogo}></img>
							</a>
						</div>
						<div className="titletext">Ilmo 0.5</div>
					</div>
					<div className="headeritem">
						<UserInfo
							isLocalDev={props!.isLocalDev}
							isDev={props!.isDev}
							setTapahtumaListat={props!.setTapahtumaListat}
							setAllEvents={props!.setAllEvents}
						/>
					</div>
				</header>
            }  
        </>
    )
}

export default BaseHeader;