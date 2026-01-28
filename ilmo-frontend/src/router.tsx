import { ReactElement } from 'react';
import { RouterProvider } from "react-router-dom";
import { routes } from './routes.tsx';

const IlmoRouter = (): ReactElement => {
    return <RouterProvider router={routes} future={{v7_startTransition: true}}/>
}

export default IlmoRouter;