import { signOut } from "supertokens-auth-react/recipe/session";

export async function handleLogout(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
    
    e.preventDefault();
    localStorage.clear()
    await signOut(); // clears tokens + calls backend /auth/signout
    window.location.href = import.meta.env.VITE_FRONTEND_PATH_LOGIN;
}