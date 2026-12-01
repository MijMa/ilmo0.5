/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_ENVIRONMENT: string;
    readonly VITE_FRONTEND_URL: string;
    readonly VITE_BACKEND_URL: string;
    readonly VITE_KEYCLOAK_URL: string;
    
    readonly VITE_API_PATH_ADMIN: string;
    readonly VITE_API_PATH_EVENT: string;
    readonly VITE_API_PATH_FORM: string;
    readonly VITE_API_PATH_PARTICIPANT: string;
    readonly VITE_API_PATH_SIGNUP: string;

    readonly VITE_FRONTEND_PATH_ADMIN: string;
    readonly VITE_FRONTEND_PATH_LOGIN: string;
    readonly VITE_FRONTEND_PATH_EVENT_SIGNUP: string;

    readonly VITE_FRONTEND_PATH_ALLEVENTS: string
    readonly VITE_FRONTEND_PATH_USERMANAGEMENT: string
    readonly VITE_FRONTEND_PATH_ADDUSER: string

    readonly VITE_KEYCLOAK_REALM: string;
    readonly VITE_KEYCLOAK_CLIENT_ID: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}