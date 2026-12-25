// Every environment variable the frontend uses: the env's value, or a local default if it isn't set.
// With the defaults the app runs locally without a .env file.
// Mirrors .env: when an entry is added, renamed or removed here, do the same in every env file.
export const config = {
    // Options: development, localdev, production. Use localdev for fast frontend dev: it has mock
    // data and no login. The default is development in the dev server and production in a build
    VITE_ENVIRONMENT: import.meta.env.VITE_ENVIRONMENT
        ?? (import.meta.env.DEV ? "development" : "production"),
    // Also used by the SuperTokens init
    VITE_FRONTEND_URL: import.meta.env.VITE_FRONTEND_URL ?? "http://localhost:5173",
    VITE_BACKEND_URL: import.meta.env.VITE_BACKEND_URL ?? "http://localhost:3000",

    // /api/auth on the server, where the nginx redirect strips /api
    VITE_SUPERTOKENS_BASE: import.meta.env.VITE_SUPERTOKENS_BASE ?? "/auth",

    // Routes for the user
    VITE_FRONTEND_PATH_ADMIN: import.meta.env.VITE_FRONTEND_PATH_ADMIN ?? "/admin",
    VITE_FRONTEND_PATH_LOGIN: import.meta.env.VITE_FRONTEND_PATH_LOGIN ?? "/admin/kirjaudu",
    VITE_FRONTEND_PATH_EVENT_SIGNUP: import.meta.env.VITE_FRONTEND_PATH_EVENT_SIGNUP
        ?? "/ilmoittautuminen",

    VITE_FRONTEND_PATH_ALLEVENTS: import.meta.env.VITE_FRONTEND_PATH_ALLEVENTS ?? "/admin/allevents",
    VITE_FRONTEND_PATH_USERMANAGEMENT: import.meta.env.VITE_FRONTEND_PATH_USERMANAGEMENT
        ?? "/admin/kayttajienhallinta",
    VITE_FRONTEND_PATH_ADDUSER: import.meta.env.VITE_FRONTEND_PATH_ADDUSER ?? "/admin/lisaa-kayttaja",
};
