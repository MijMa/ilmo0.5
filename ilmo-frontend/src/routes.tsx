import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouteObject } from "react-router-dom";
import Ilmoittautuminen from './pages/Ilmoittautuminen.tsx';
import NotFound from './pages/404.tsx';
import PublicSignups from './pages/PublicSignups.tsx';
import { AdminEntry } from './AdminEntry.tsx';
import { RequireSession } from './auth/RequireSession.tsx';
const Kirjautuminen = lazy(() => import('./pages/Kirjautuminen.tsx'));
const Koti = lazy(() => import('./pages/Koti.tsx'));
const AllEvents = lazy(() => import('src/pages/AllEvents.tsx'));
const AddAdmin = lazy(() => import('./pages/AddAdmin.tsx'));
const UserManagement = lazy(() => import('./pages/UserManagement.tsx'));

const protectedAdminRoutes: RouteObject[] = [
    { 
        index: true,
        element: 
            <Suspense fallback={<div className='LoadingHome'>loading</div>}>
                <Koti />
            </Suspense>,
    },
    { path: "kayttajienhallinta", element: <UserManagement/> },
    { path: "lisaa-kayttaja", element: <AddAdmin/> },
    { path: "allevents", element: <AllEvents/> },
];

const adminRoutes: RouteObject[] = [
    {
        path: "kirjaudu",
        element: <Kirjautuminen/>
    },
    {
        element: <RequireSession/>, //RequireSession is the SessionAuth wrapped outlet
        children: protectedAdminRoutes,
    },
];

const openRoutes: RouteObject[] = [
    { path: "admin", element: <AdminEntry/>, children: adminRoutes }, //Adminentry is the SuperTokensWrapper wrapped outlet
    { path: "ilmoittautuminen/:formId", element: <Ilmoittautuminen/> },
    { index: true, element: <PublicSignups/> },
    { path: "*", element: <NotFound/> },
];

const routerEntry = createBrowserRouter([
    { path: "/", children: openRoutes },
]);
export default routerEntry;
