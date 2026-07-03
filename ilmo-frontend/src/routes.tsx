import { lazy, Suspense } from 'react';
import Ilmoittautuminen from './pages/Ilmoittautuminen.tsx';
const Kirjautuminen = lazy(() => import('./pages/Kirjautuminen.tsx'));
const Koti = lazy(() => import('./pages/Koti.tsx'));
const AllEvents = lazy(() => import('src/pages/AllEvents.tsx'));
const AddAdmin = lazy(() => import('./pages/AddAdmin.tsx'));
const UserManagement = lazy(() => import('./pages/UserManagement.tsx'));
import { SessionAuth } from 'supertokens-auth-react/recipe/session/index';
import NotFound from './pages/404.tsx';
import { createBrowserRouter } from "react-router-dom";
import AdminEntry from './AdminEntry.tsx';
const isLocalDev = import.meta.env.VITE_ENVIRONMENT === "localdev";


const adminroutes = [
    {
        path: "kirjaudu",
        element: <Kirjautuminen/>,
    },
    {
        path: "",
        element: 
            <Suspense fallback={<div className='LoadingHome'>loading</div>}>
                {isLocalDev ? (
                    <Koti />
                ) : (
                    <SessionAuth>
                        <Koti />
                    </SessionAuth>
                )}
            </Suspense>,
    },
    {
        path: "kayttajienhallinta",
        element: 
            <SessionAuth>
                <UserManagement/>
            </SessionAuth>
    },
    {
        path: "lisaa-kayttaja",
        element: 
            <SessionAuth>
                <AddAdmin/>
            </SessionAuth>
    },
    {
        path: "allevents",
        element: 
            <SessionAuth>
                <AllEvents/>
            </SessionAuth>,
    },
];

const openroutes = [
    {
        path: "admin",
        element: <AdminEntry/>,
        children: adminroutes,
    },
    {
        path: "ilmoittautuminen/:formId",
        element: <Ilmoittautuminen/>,
    },
    {
        path: "*",
        element: <NotFound/>,
    },
    {
        index: true,
        element: <NotFound/>,
    },
];

const routerEntry = createBrowserRouter(
    [
        {
            path: "/",
            children: openroutes,
        }
    ]
);
export default routerEntry;