import { ReactNode } from "react"
import "src/styles/components/mainLayout/mainlayout.css"


type MainLayoutProps = {
    header: ReactNode,
    children: ReactNode,
    mainAreaClasses?: string //Modifier classes added on top of .mainarea
}

export const MainLayout: React.FC<MainLayoutProps> = ({header, children, mainAreaClasses}) => {
    return(
        <div className="grid-container-main">
            {header}

            <div className="rightarea" />
            <div className={"mainarea" + (mainAreaClasses ? " " + mainAreaClasses : "")}>
                {children}
            </div>
            <div className="leftarea" />
        </div> 
    )
}
