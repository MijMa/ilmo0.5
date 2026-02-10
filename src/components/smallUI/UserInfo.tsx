import { useEffect, useState } from "react";
import { handleFetchUser } from "src/auth/handlers/handleFetchUser";

const UserInfo = () => {
    const [user, setUser] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
        const result = await handleFetchUser();
            setUser(result);
        };

        fetchUser();
    }, []);

    return (
        <>
            <p className="koti-infotext">{user}</p>
        </>
    );
}

export { UserInfo };