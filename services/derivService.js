const axios = require("axios");
const deriv = require("../config/derivConfig");

function deriveNickname(fullName = "", email = "") {
  const firstName = String(fullName).trim().split(/\s+/)[0];
  if (firstName) return firstName;

  const emailName = String(email).trim().split("@")[0];
  return emailName || "";
}

function pickPrimaryAccount(profile = {}, loginId = "") {
  const accounts = Array.isArray(profile.account_list)
    ? profile.account_list
    : [];

  const target = String(
    loginId || profile.loginid || profile.loginId || ""
  ).toLowerCase();

  return (
    accounts.find(
      (acc) =>
        String(acc.loginid || acc.loginId || "").toLowerCase() === target
    ) || accounts[0] || null
  );
}

// =====================================
// Exchange Authorization Code For Token
// =====================================

exports.exchangeCodeForToken = async (code, codeVerifier) => {
  try {
    const response = await axios.post(
      deriv.TOKEN_URL,
      new URLSearchParams({
        grant_type: "authorization_code",
        app_id: deriv.APP_ID,
        code,
        redirect_uri: deriv.REDIRECT_URI,
        code_verifier: codeVerifier,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    console.log("======================================");
    console.log("✅ TOKEN EXCHANGE SUCCESS");
    console.log(response.data);
    console.log("======================================");

    return response.data;
  } catch (err) {
    console.log("");
    console.log("========== TOKEN EXCHANGE ERROR ==========");
    console.log("Status:");
    console.log(err.response?.status);

    console.log("");

    console.log("Headers:");
    console.log(err.response?.headers);

    console.log("");

    console.log("Data:");
    console.log(err.response?.data);

    console.log("");

    console.log("Message:");
    console.log(err.message);

    console.log("==========================================");
    console.log("");

    throw err;
  }
};

// =====================================
// Get Deriv User Profile
// =====================================

exports.getProfile = async (accessToken) => {
  try {
    const response = await axios.get(`${deriv.API_URL}/user/profile`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return response.data;
  } catch (err) {
    console.log("");
    console.log("========== PROFILE ERROR ==========");
    console.log(err.response?.status);
    console.log(err.response?.data);
    console.log("===================================");
    console.log("");

    throw err;
  }
};

// =====================================
// Get Trading Accounts
// =====================================

exports.getAccounts = async (accessToken) => {
  try {
    const response = await axios.get(`${deriv.API_URL}/trading/v1/accounts`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return response.data;
  } catch (err) {
    console.log("");
    console.log("========== ACCOUNT ERROR ==========");
    console.log(err.response?.status);
    console.log(err.response?.data);
    console.log("===================================");
    console.log("");

    throw err;
  }
};

// =====================================
// Get Wallets
// =====================================

exports.getWallets = async (accessToken) => {
  try {
    const response = await axios.get(`${deriv.API_URL}/trading/v1/wallets`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return response.data;
  } catch (err) {
    console.log("");
    console.log("========== WALLET ERROR ==========");
    console.log(err.response?.status);
    console.log(err.response?.data);
    console.log("==================================");
    console.log("");

    throw err;
  }
};

// =====================================
// Build D-Pesa FX User
// =====================================

exports.buildUser = (profile = {}) => {
  const fullName =
    profile.fullname || profile.full_name || profile.fullName || "";

  const email = profile.email || "";
  const loginId = profile.loginid || profile.loginId || "";
  const primaryAccount = pickPrimaryAccount(profile, loginId);

  return {
    fullName,
    nickname: profile.nickname || deriveNickname(fullName, email),
    email,
    loginId,
    currency: profile.currency || primaryAccount?.currency || "",
    country: profile.country || "",
    balance: Number(profile.balance ?? primaryAccount?.balance ?? 0),
    accountType: primaryAccount?.account_type || profile.account_type || "",
    preferredLanguage: profile.preferred_language || "",
    accountList: profile.account_list || [],
  };
};