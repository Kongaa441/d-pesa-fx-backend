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

        const {
            codeVerifier,
            codeChallenge
        } = generatePKCE();

        const state = uuidv4();

        pkceStore[state] = codeVerifier;

        const params = new URLSearchParams({

            response_type: "code",

            client_id: deriv.CLIENT_ID,

            redirect_uri: deriv.REDIRECT_URI,

            scope: deriv.SCOPE,

            state,

            code_challenge: codeChallenge,

            code_challenge_method: "S256"

        });

        const oauthURL =
            `${deriv.AUTH_URL}?${params.toString()}`;

        return res.json({

            success: true,

            oauthURL

        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};