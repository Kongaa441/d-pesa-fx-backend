require("dotenv").config();

module.exports = {

    PORT: process.env.PORT || 5000,

    FRONTEND_URL: process.env.FRONTEND_URL,

    // OAuth 2.0 Configuration
    CLIENT_ID: process.env.DERIV_CLIENT_ID,

    REDIRECT_URI: process.env.DERIV_CALLBACK,

    SCOPE: process.env.DERIV_SCOPE || "trade account_manage payments",

    // Deriv OAuth Endpoints
    AUTH_URL: "https://auth.deriv.com/oauth2/auth",

    TOKEN_URL: "https://auth.deriv.com/oauth2/token",

    // Deriv REST API
    API_URL: "https://api.derivws.com"

};