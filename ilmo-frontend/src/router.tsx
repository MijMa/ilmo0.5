import { ReactElement } from 'react';
import { RouterProvider } from "react-router-dom";
import { routerEntry } from './routes.tsx';

const IlmoRouter = (): ReactElement => {
    return <RouterProvider router={routerEntry}/>
}

export default IlmoRouter;