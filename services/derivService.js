// =====================================
// Exchange Authorization Code For Token
// =====================================

exports.exchangeCodeForToken = async (code, codeVerifier) => {
  try {

    const body = new URLSearchParams();

    body.append("grant_type", "authorization_code");
    body.append("app_id", deriv.APP_ID);
    body.append("code", code);
    body.append("redirect_uri", deriv.REDIRECT_URI);
    body.append("code_verifier", codeVerifier);

    console.log("======================================");
    console.log("TOKEN REQUEST");
    console.log(body.toString());
    console.log("======================================");

    const response = await axios.post(
      deriv.TOKEN_URL,
      body.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Accept": "application/json"
        }
      }
    );

    console.log("======================================");
    console.log("TOKEN EXCHANGE SUCCESS");
    console.log(response.data);
    console.log("======================================");

    return response.data;

  } catch (err) {

    console.log("");
    console.log("========== TOKEN EXCHANGE ERROR ==========");
    console.log("STATUS:");
    console.log(err.response?.status);

    console.log("");
    console.log("HEADERS:");
    console.log(err.response?.headers);

    console.log("");
    console.log("DATA:");
    console.log(err.response?.data);

    console.log("");
    console.log("MESSAGE:");
    console.log(err.message);
    console.log("==========================================");
    console.log("");

    throw err;
  }
};