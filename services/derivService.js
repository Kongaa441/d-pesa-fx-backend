const axios = require("axios");
const deriv = require("../config/derivConfig");

// =====================================
// Exchange Authorization Code For Token
// =====================================

exports.exchangeCodeForToken = async (code, codeVerifier) => {
    try {
        const response = await axios.post(
            deriv.TOKEN_URL,
            new URLSearchParams({
                grant_type: "authorization_code",
                client_id: deriv.CLIENT_ID,
                code,
                redirect_uri: deriv.REDIRECT_URI,
                code_verifier: codeVerifier
            }),
            {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            }
        );

        return response.data;

    } catch (err) {
        console.error("Token Exchange Error:", err.response?.data || err.message);
        throw err;
    }
};

// =====================================
// Get Deriv User Profile
// =====================================

exports.getProfile = async (accessToken) => {
    try {
        const response = await axios.get(
            `${deriv.API_URL}/user/profile`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        return response.data;

    } catch (err) {
        console.error("Profile Error:", err.response?.data || err.message);
        throw err;
    }
};

// =====================================
// Get Trading Accounts
// =====================================

exports.getAccounts = async (accessToken) => {
    try {
        const response = await axios.get(
            `${deriv.API_URL}/trading/v1/accounts`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        return response.data;

    } catch (err) {
        console.error("Accounts Error:", err.response?.data || err.message);
        throw err;
    }
};

// =====================================
// Get Wallets
// =====================================

exports.getWallets = async (accessToken) => {
    try {
        const response = await axios.get(
            `${deriv.API_URL}/trading/v1/wallets`,
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        return response.data;

    } catch (err) {
        console.error("Wallet Error:", err.response?.data || err.message);
        throw err;
    }
};

// =====================================
// Build User Object For D-Pesa FX
// =====================================

exports.buildUser = (profile) => {

    return {

        fullName: profile.full_name || "",

        email: profile.email || "",

        nickname: profile.nickname || "",

        loginId: profile.loginid || "",

        currency: profile.currency || "",

        country: profile.country || "",

        accountType: profile.account_type || ""

    };

};