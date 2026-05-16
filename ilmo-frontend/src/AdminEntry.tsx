import { Outlet } from "react-router-dom";

import { supertokensInit } from './auth/supertokens.ts';
supertokensInit();
import { SuperTokensWrapper } from 'supertokens-auth-react';

//Initializes supertokens context for /admin routes
//Does not redirect users, Sessionauth does that, this enables Sessionauth
export default function AdminEntry() {
  return (
    <SuperTokensWrapper>
      <Outlet />
    </SuperTokensWrapper>
  );
}