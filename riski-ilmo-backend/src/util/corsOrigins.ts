// The one origin the browser may call the API from with cookies: the Vite dev server in development,
// otherwise WEBSITE_DOMAIN (must include the scheme). nginx redirects www to the bare domain.
export const allowedOrigin = (): string => {
  if (process.env.ENVIRONMENT === "development") {
    return "http://localhost:5173";
  }
  return new URL(process.env.WEBSITE_DOMAIN!).origin; //Drops any trailing slash or path
};
