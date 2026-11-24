
import SuperTokens from "supertokens-auth-react";
import { recipes } from "./recipes";

export const supertokensInit = () => {

  SuperTokens.init({
    appInfo: {
      // learn more https://supertokens.com/docs/references/frontend-sdks/reference#sdk-configuration
      appName: "ilmo0.5",
      apiDomain: import.meta.env.VITE_BACKEND_URL,
      websiteDomain: import.meta.env.VITE_FRONTEND_URL,
      apiBasePath: import.meta.env.VITE_SUPERTOKENS_BASE,
      websiteBasePath: import.meta.env.VITE_FRONTEND_PATH_LOGIN, //supp relpath
    },
    recipeList: recipes,
  });
}