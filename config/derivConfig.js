require("dotenv").config();

module.exports = {
    PORT: process.env.PORT || 5000,

    FRONTEND_URL: process.env.FRONTEND_URL,

    APP_ID: process.env.DERIV_APP_ID,

    CLIENT_ID: process.env.DERIV_APP_ID,

    REDIRECT_URI: process.env.DERIV_CALLBACK,

    SCOPE: process.env.DERIV_SCOPE || "trade account_manage",

    AUTH_URL: "https://auth.deriv.com/oauth2/auth",

    TOKEN_URL: "https://auth.deriv.com/oauth2/token",

    API_URL: "https://api.derivws.com"
};