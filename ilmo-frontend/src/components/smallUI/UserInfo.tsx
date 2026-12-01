import { useEffect, useState } from "react";
import { handleFetchUser } from "src/auth/handlers/handleFetchUser";
import { handleLogout } from "src/auth/handlers/logout";
import { eventAmalgam } from "src/types/amalgamations";
import { Tapahtuma } from "src/types/event-types";
import { onReset } from "src/utils/onReset";
import { createTestTableData } from "src/utils/services/createTestTabledata";
import { fetchAdminData } from "src/utils/services/fetchAdminData";
import "src/styles/components/smallUI/userinfo.css"

type UserInfoProps = {
    isLocalDev: boolean;
    isDev: boolean;
    setTapahtumaListat: React.Dispatch<React.SetStateAction<eventAmalgam | null>>;
    setAllEvents: React.Dispatch<React.SetStateAction<Tapahtuma[]>>;
}

const UserInfo: React.FC<UserInfoProps> = ({isLocalDev, isDev, setTapahtumaListat, setAllEvents}) => {
    const [user, setUser] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            const result = await handleFetchUser();
            setUser(result);
        };

        fetchUser();
    }, []);

    return (
        <div className="userinfo">
            <p className="koti-infotext">{user}</p>
            {(isLocalDev || isDev) && <>
                <a
                    href={import.meta.env.VITE_FRONTEND_PATH_LOGIN}
                    className="koti-infotext"
                    onClick={(e) => handleLogout(e)}
                >
                    Kirjaudu ulos(ja poista state)
                </a>
                <br/>
                <a
                    href=""
                    className="koti-infotext h"
                    style={{ marginRight: "1rem" }}
                    onClick={(e) => onReset(e, setTapahtumaListat, setAllEvents)}
                >
                    Bobby Tables
                </a>
                <a
                    href=""
                    className="koti-infotext h"
                    onClick={(e) => {
                        createTestTableData(e, setAllEvents, setTapahtumaListat);
                        fetchAdminData(setAllEvents, setTapahtumaListat, isLocalDev);
                    }}
                >
                    Repopulate tables
                </a>
            </>}
        </div>
    );
}

export { UserInfo };