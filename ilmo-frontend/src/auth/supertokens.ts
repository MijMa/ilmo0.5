
import SuperTokens from "supertokens-auth-react";
import { recipes } from "./recipes";

export const supertokensInit = () => {
  SuperTokens.init({
    appInfo: {
      // learn more https://supertokens.com/docs/references/frontend-sdks/reference#sdk-configuration
      appName: "ilmo1.0",
      apiDomain: "localhost:3000",
      websiteDomain: "localhost:5173",
      apiBasePath: "/auth",
      websiteBasePath: "/kirjaudu",
    },
    recipeList: recipes,
  });
}