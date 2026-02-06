import { lazy, Suspense } from 'react';
import Ilmoittautuminen from './pages/Ilmoittautuminen.tsx';
const Kirjautuminen = lazy(() => import('./pages/Kirjautuminen.tsx'));
const Koti = lazy(() => import('./pages/Koti.tsx'));
const AllEvents = lazy(() => import('src/pages/AllEvents.tsx'));
const SignUp = lazy(() => import('./pages/SignUp.tsx'));
const UserManagement = lazy(() => import('./pages/UserManagement.tsx'));
import { SessionAuth } from 'supertokens-auth-react/recipe/session/index';
import NotFound from './pages/404.tsx';
import { createBrowserRouter } from "react-router-dom";
import AdminEntry from './AdminEntry.tsx';


const adminroutes = [
    {
        path: "/kirjaudu",
        element: <Kirjautuminen/>,
    },
    {
        path: "/admin",
        element: 
            <Suspense fallback={<div className='LoadingHome'>loading</div>}>
                <SessionAuth>
                    <Koti />
                </SessionAuth>
            </Suspense>,
        children: [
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
                path: "/allevents",
                element: 
                    <SessionAuth>
                        <AllEvents />
                    </SessionAuth>,
            },
        ],
    },
];

export const routes = createBrowserRouter(
    [   
        {
            path: "/",
            element: ( <Suspense fallback="Loading…"> <AdminEntry /> </Suspense> ),
            children: adminroutes,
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