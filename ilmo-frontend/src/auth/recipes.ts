// auth/recipes.ts (frontend)
import Session from "supertokens-auth-react/recipe/session";

export async function getRecipes() {
  const EmailPassword = (await import(
    "supertokens-auth-react/recipe/emailpassword"
  )).default;

  return [
    Session.init(),
    EmailPassword.init({
      signInAndUpFeature: {
        signInForm: {
          formFields: [
            {
              id: "email", //Username field internally
              label: "Username",
              placeholder: "Enter your username",
            },
            {
              id: "password",
              label: "Password",
              placeholder: "Enter your password"
            }
          ]
        },
        signUpForm: {
          //This thing only exists for the override of having more than 2 fields,
          // currently unused
          formFields: [
            {
              id: "email", // username field
              label: "Username",
              placeholder: "Enter your username",
            },
            {
              id: "password",
              label: "Password",
              placeholder: "Enter your password",
            },
            // {
            //   id: "emailAddress", //Extra field only for signup
            //   label: "Email",
            //   placeholder: "Enter your email",
            // }
          ]
        }
      }
    }),
  ];
}
