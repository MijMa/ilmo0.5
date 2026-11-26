import { ReactNode } from "react"


type MainLayoutProps = {
    header: ReactNode,
    children: ReactNode,
    mainAreaClasses?: string
}

export const MainLayout: React.FC<MainLayoutProps> = ({header, children, mainAreaClasses}) => {
    return(
        // Use this everywhere TODO
        <div className="grid-container-main">
            {header}

            <div className="rightarea" />
            <div className={mainAreaClasses ?? "mainarea"}>
                {children}
            </div>
            <div className="leftarea" />
        </div> 
    )
}