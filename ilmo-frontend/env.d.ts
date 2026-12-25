/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_ENVIRONMENT: string;
    readonly VITE_FRONTEND_URL: string;
    readonly VITE_BACKEND_URL: string;
    readonly VITE_SUPERTOKENS_BASE: string;

    readonly VITE_FRONTEND_PATH_ADMIN: string;
    readonly VITE_FRONTEND_PATH_LOGIN: string;
    readonly VITE_FRONTEND_PATH_EVENT_SIGNUP: string;

    readonly VITE_FRONTEND_PATH_ALLEVENTS: string
    readonly VITE_FRONTEND_PATH_USERMANAGEMENT: string
    readonly VITE_FRONTEND_PATH_ADDUSER: string
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}