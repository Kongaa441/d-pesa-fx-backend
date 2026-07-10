const jwt = require("jsonwebtoken");

const { pkceStore } = require("../services/pkceService");
const derivService = require("../services/derivService");

const {
    createSignupSession
} = require("../services/signupSessionService");

const {
    findByLoginId
} = require("../models/User");

const deriv = require("../config/derivConfig");

// =====================================
// DERIV OAUTH CALLBACK
// =====================================

exports.callback = async (req, res) => {

    try {

        const {
            code,
            state,
            error
        } = req.query;

        console.log("======================================");
        console.log("DERIV CALLBACK RECEIVED");
        console.log("Code:", code);
        console.log("State:", state);
        console.log("Error:", error);
        console.log("======================================");

        // ============================
        // OAuth Error
        // ============================

        if (error) {

            console.log("OAuth Error:", error);

            return res.redirect(
                `${deriv.FRONTEND_URL}?error=${encodeURIComponent(error)}`
            );

        }

        // ============================
        // Validate Request
        // ============================

        if (!code || !state) {

            console.log("Missing code or state");

            return res.status(400).json({

                success: false,

                message: "Missing authorization code."

            });

        }

        // ============================
        // Verify PKCE State
        // ============================

        const codeVerifier =
            pkceStore.get(state);

        console.log("PKCE Code Verifier:", codeVerifier ? "FOUND" : "NOT FOUND");

        if (!codeVerifier) {

            return res.status(400).json({

                success: false,

                message: "Invalid OAuth state."

            });

        }

        pkceStore.delete(state);

        // ============================
        // Exchange Code For Token
        // ============================

        console.log("Exchanging authorization code...");

        const tokenData =
            await derivService.exchangeCodeForToken(
                code,
                codeVerifier
            );

        console.log("Token exchange successful!");
        console.log(tokenData);

        const accessToken =
            tokenData.access_token;

        // ============================
        // Fetch Deriv Profile
        // ============================

        console.log("Fetching Deriv profile...");

        const profile =
            await derivService.getProfile(
                accessToken
            );

        console.log("Profile received:");
        console.log(profile);

        const derivUser =
            derivService.buildUser(profile);

        console.log("Built User:");
        console.log(derivUser);

        // ============================
        // Existing User?
        // ============================

        console.log("Checking existing user...");

        const existingUser =
            findByLoginId(
                derivUser.loginId
            );

        if (existingUser) {

            console.log("Existing user found.");

            existingUser.derivConnected = true;

            existingUser.derivAccessToken =
                accessToken;

            const token = jwt.sign(

                {

                    id: existingUser.id,

                    loginId: existingUser.loginId,

                    email: existingUser.email

                },

                process.env.JWT_SECRET,

                {

                    expiresIn: "7d"

                }

            );

            console.log("Redirecting existing user...");

            return res.redirect(

                `${deriv.FRONTEND_URL}?` +

                new URLSearchParams({

                    token,

                    existingUser: "true"

                }).toString()

            );

        }

        // ============================
        // New User
        // ============================

        console.log("Creating signup session...");

        const signupSessionId =
            createSignupSession({

                accessToken,

                derivUser

            });

        console.log("Signup Session ID:", signupSessionId);

        console.log("Redirecting to Complete Signup...");

        return res.redirect(

            `${deriv.FRONTEND_URL}/complete-signup?` +

            new URLSearchParams({

                signupSessionId

            }).toString()

        );

    }

    catch (err) {

        console.log("======================================");
        console.log("CALLBACK FAILED");
        console.log(err.response?.data || err.message);
        console.log("======================================");

        return res.status(500).json({

            success: false,

            message:
                err.response?.data?.message ||
                err.message ||
                "OAuth callback failed"

        });

    }

};