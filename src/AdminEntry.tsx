import { Outlet } from "react-router-dom";

import { supertokensInit } from './auth/supertokens.ts';
await supertokensInit();
import { SuperTokensWrapper } from 'supertokens-auth-react';


export default function AdminEntry() {
  return (
    <SuperTokensWrapper>
      <Outlet />
    </SuperTokensWrapper>
  );
}