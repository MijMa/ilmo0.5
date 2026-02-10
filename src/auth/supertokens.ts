
import SuperTokens from "supertokens-auth-react";
import { getRecipes } from "./recipes";

export const supertokensInit = async () => {

  const recipeList = await getRecipes();
  
  SuperTokens.init({
    appInfo: {
      // learn more https://supertokens.com/docs/references/frontend-sdks/reference#sdk-configuration
      appName: "ilmo0.5",
      apiDomain: import.meta.env.VITE_BACKEND_URL,
      websiteDomain: import.meta.env.VITE_FRONTEND_URL,
      apiBasePath: "/auth",
      websiteBasePath: import.meta.env.VITE_FRONTEND_PATH_LOGIN,
    },
    recipeList: recipeList,
  });
}