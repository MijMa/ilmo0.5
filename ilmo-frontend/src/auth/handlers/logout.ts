import { signOut } from "supertokens-auth-react/recipe/session";
import { config } from "src/envconfig";

export async function handleLogout(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    
    e.preventDefault();
    localStorage.clear()
    await signOut(); // clears tokens + calls backend /auth/signout
    window.location.href = config.VITE_FRONTEND_PATH_LOGIN;
}