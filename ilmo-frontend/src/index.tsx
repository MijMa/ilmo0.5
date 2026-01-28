import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { StrictMode } from "react";
import { SuperTokensWrapper } from 'supertokens-auth-react';
import { supertokensInit } from './auth/supertokens.ts';

supertokensInit();

ReactDOM.createRoot(document.getElementById('root')!).render(
    <SuperTokensWrapper>
        <StrictMode>
            <App />
        </StrictMode>
    </SuperTokensWrapper>
);