import { useCallback, useEffect, useState } from "react";
import "src/styles/pages/allusers.css";
import BaseHeader from "src/components/smallUI/Headers";
import { handleFetchAdmins } from "src/auth/handlers/handleFetchAdmins";
import { handleDeleteAdmin } from "src/auth/handlers/handleDeleteAdmin";
import SmallNavbar from "src/components/smallUI/SmallNavbar";


//sivu jonka kautta voi tarkastella ja poistaa admintason käyttäjiä
const UserManagement = () => {
    const [userState, setUserState] = useState<Record<string, any> | null>(null);


    const fetchData = useCallback(async () => {
        const users = await handleFetchAdmins();        
        if (users) {
            setUserState(users);
        };
    },[] );

    useEffect(() => {
        fetchData();
    }, []);
    

    return(
        <div className="allusers-grid-container">
            <BaseHeader type="big"/>

            <div className="rightarea" />
            <div className="mainarea">
                <SmallNavbar 
                    links={[
                        import.meta.env.VITE_FRONTEND_PATH_ALLEVENTS,
                        import.meta.env.VITE_FRONTEND_PATH_ADDUSER
                    ]}
                    linktexts={["Kaikki tapahtumat", "Lisää käyttäjiä"]}
                />
                <div className="mainarea-header">
                    Kaikki alustan käyttäjät:
                </div>
                {
                    userState && userState.map((user: any, key: number) => {
                        return(
                            <div className="allusers-listitem-container" key={key}>
                                <div className="form-input-container-allusers">
                                    <div className="allusers-item-container">
                                        <div className="allusers-index">{key+1}</div>
                                    </div>
                                    <div className="allusers-item-container">
                                        <div className={"participantinfo-div"}>
                                            {user.tenantIds}
                                        </div>
                                    </div>
                                    <div className="allusers-item-container">
                                        <div className={"allusersinfo-div"}>
                                            {user.emails}
                                        </div>
                                    </div>
                                    <div className="allusers-item-container">
                                        {
                                        (user.emails[0] !== "admin@admin.fi") && 
                                        <button className="poistonappi" onClick={() => handleDeleteAdmin(user.id)}>
                                            Poista käyttäjä
                                        </button>
                                        }
                                    </div>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <div className="leftarea" />
        </div>
    )
}

export default UserManagement;