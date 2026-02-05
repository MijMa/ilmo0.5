import { lazy, Suspense } from 'react';
const Koti = lazy(() => import('./pages/Koti.tsx'));
const Ilmoittautuminen = lazy(() => import('./pages/Ilmoittautuminen.tsx'));
import Kirjautuminen from './pages/Kirjautuminen.tsx';
import AllEvents from 'src/pages/AllEvents.tsx';
import SignUp from './pages/SignUp.tsx';
import NotFound from './pages/404.tsx';
import { createBrowserRouter } from "react-router-dom";
import { SessionAuth } from 'supertokens-auth-react/recipe/session/index';
import UserManagement from './pages/UserManagement.tsx';

const loginRoute = {
        path: "kirjaudu",
        element: <Kirjautuminen/>,
};


const routes = createBrowserRouter(
    [
        loginRoute,
        {
            path: "/kayttajienhallinta",
            element: 
                <SessionAuth>
                    <UserManagement />
                </SessionAuth>
        },
        {
            path: "/lisaa-kayttaja",
            element: 
                <SessionAuth>
                    <SignUp />
                </SessionAuth>
        },
        {
            path: "/",
            element: 
                <Suspense fallback={<div className='LoadingHome'>loading</div>}>
                    <SessionAuth>
                        <Koti />
                    </SessionAuth>
                </Suspense>
        },
        {
            path: "allevents",
            element: 
                <SessionAuth>
                    <AllEvents />
                </SessionAuth>,
        },
        {
            path: "ilmoittautuminen/:formId",
            element: <Ilmoittautuminen />,
        },
        {
            path: "*",
            element: <NotFound />,
        },
    ], 
    {
        future: {
            v7_relativeSplatPath: true,
        }
    }
);

export { routes };