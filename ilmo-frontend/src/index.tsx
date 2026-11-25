import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { StrictMode } from "react";
import { loadZod } from './tests&data/validation/getZodSync.ts';
import './styles/reset.css';
import './styles/general.css';

loadZod();

ReactDOM.createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>
);