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

        // ============================
        // OAuth Error
        // ============================

        if (error) {

            return res.redirect(
                `${deriv.FRONTEND_URL}?error=${encodeURIComponent(error)}`
            );

        }

        // ============================
        // Validate Request
        // ============================

        if (!code || !state) {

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

        const tokenData =
            await derivService.exchangeCodeForToken(
                code,
                codeVerifier
            );

        const accessToken =
            tokenData.access_token;

        // ============================
        // Fetch Deriv Profile
        // ============================

        const profile =
            await derivService.getProfile(
                accessToken
            );

        const derivUser =
            derivService.buildUser(profile);

        // ============================
        // Existing User?
        // ============================

        const existingUser =
            findByLoginId(
                derivUser.loginId
            );

        if (existingUser) {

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

        const signupSessionId =
            createSignupSession({

                accessToken,

                derivUser

            });

        return res.redirect(

            `${deriv.FRONTEND_URL}/complete-signup?` +

            new URLSearchParams({

                signupSessionId

            }).toString()

        );

    }

    catch (err) {

        console.error(
            err.response?.data || err.message
        );

        return res.status(500).json({

            success: false,

            message:
                err.response?.data?.message ||
                err.message ||
                "OAuth callback failed"

        });

    }

};