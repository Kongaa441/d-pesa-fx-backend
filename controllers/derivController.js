const { v4: uuidv4 } = require("uuid");

const deriv = require("../config/derivConfig");

const {
    generatePKCE,
    pkceStore
} = require("../services/pkceService");

// =========================================
// CONNECT TO DERIV OAUTH
// =========================================

exports.connect = async (req, res) => {

    try {

        // Generate PKCE
        const {
            codeVerifier,
            codeChallenge
        } = generatePKCE();

        // Generate OAuth State
        const state = uuidv4();

        // Save verifier
        pkceStore.set(state, codeVerifier);

        // ===================================
        // DEBUG
        // ===================================

        console.log("========================================");
        console.log("GENERATING DERIV OAUTH URL");
        console.log("APP ID:", deriv.APP_ID);
        console.log("Redirect URI:", deriv.REDIRECT_URI);
        console.log("Scope:", deriv.SCOPE);
        console.log("State:", state);
        console.log("========================================");

        // ===================================
        // Build OAuth URL
        // ===================================

        const params = new URLSearchParams({

            response_type: "code",

            client_id: deriv.APP_ID,

            redirect_uri: deriv.REDIRECT_URI,

            scope: deriv.SCOPE,

            state,

            code_challenge: codeChallenge,

            code_challenge_method: "S256"

        });

        const oauthURL =
            `${deriv.AUTH_URL}?${params.toString()}`;

        console.log("OAuth URL:");
        console.log(oauthURL);

        return res.json({

            success: true,

            oauthURL

        });

    }

    catch (err) {

        console.error("========================================");
        console.error("DERIV CONNECT ERROR");
        console.error(err);
        console.error("========================================");

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};