import { Outlet } from "react-router-dom";

import { supertokensInit } from './auth/supertokens.ts';
await supertokensInit();

export default function AdminEntry() {
  return (
      <Outlet />
  );
}
