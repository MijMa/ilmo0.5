import SuperTokens from "supertokens-node";
import { recipes } from "./recipes.js";
import { config } from "../envconfig/config.js";

export const InitSupertokens = () => {
  SuperTokens.init({
    framework: "fastify",
    supertokens: {
      connectionURI: config.SUPERTOKENS_CORE_URI, // your self-hosted Core
      //apiKey: undefined // if Core is configured with an API key provide value
    },
    appInfo: {
      appName: config.APP_NAME,
      apiDomain: config.API_DOMAIN,
      websiteDomain: config.WEBSITE_DOMAIN,
      apiBasePath: "/auth",
      websiteBasePath: "/"
    },
    recipeList: recipes
  });
}
