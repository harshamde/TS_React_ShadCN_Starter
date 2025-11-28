export const PATH = {
  ROOT: "/",

  //------------------Auth-----------------
  AUTH: "auth",
  LOGIN: "login",
  REGISTER: "register",
  VERIFY_EMAIL: "verify-email",
  RESET_PASSWORD: "reset-password",
  CREATE_NEW_PASSWORD: "create-new-password",
  PASSWORD_RESET_SUCCESS: "password-reset-success",

  //------------------Onboarding------------

  // ----------------- Root --------------
  HOME: "home",
  PROFILE: "profile",
  HELP: "help",
  PRICING: "pricing",
  ORGANIZATIONS: "/organizations",
};

export const API_PATH = {
  LOGIN: "auth/login",
  VERIFY_USER: "user/verify",
  ORGANIZATION: {
    GET_ALL: "organization/all",
    CREATE: "organization"
  }
}
