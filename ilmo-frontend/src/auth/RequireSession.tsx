import { Outlet } from 'react-router-dom';
import { SessionAuth } from 'supertokens-auth-react/recipe/session/index';

const isLocalDev = import.meta.env.VITE_ENVIRONMENT === "localdev";

//Guards all protected /admin routes with a single SessionAuth.
//Skipped entirely in local development.
export const RequireSession = () => {
    return isLocalDev ? <Outlet /> : <SessionAuth><Outlet /></SessionAuth>;
}
