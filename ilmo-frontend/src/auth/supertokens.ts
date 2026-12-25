
import SuperTokens from "supertokens-auth-react";
import { recipes } from "./recipes";
import { config } from "src/envconfig";

export const supertokensInit = () => {

  SuperTokens.init({
    appInfo: {
      // learn more https://supertokens.com/docs/references/frontend-sdks/reference#sdk-configuration
      appName: "ilmo0.5",
      apiDomain: config.VITE_BACKEND_URL,
      websiteDomain: config.VITE_FRONTEND_URL,
      apiBasePath: config.VITE_SUPERTOKENS_BASE,
      websiteBasePath: config.VITE_FRONTEND_PATH_LOGIN, //supp relpath
    },
    recipeList: recipes,
  });
}