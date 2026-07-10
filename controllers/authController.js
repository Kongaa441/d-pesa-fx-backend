const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

const {
    users,
    addUser,
    findByPhone,
    findByEmail
} = require("../models/User");

const {
    getSignupSession,
    deleteSignupSession
} = require("../services/signupSessionService");

// =====================================
// COMPLETE SIGNUP
// =====================================

exports.completeSignup = async (req, res) => {

    try {

        const {

            signupSessionId,

            phone,

            password

        } = req.body;

        if (
            !signupSessionId ||
            !phone ||
            !password
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "signupSessionId, phone and password are required."

            });

        }

        // Get temporary signup session

        const session =
            getSignupSession(
                signupSessionId
            );

        if (!session) {

            return res.status(400).json({

                success: false,

                message:
                    "Signup session expired."

            });

        }

        const {

            derivUser,

            accessToken

        } = session;

        // Prevent duplicate email

        if (
            derivUser.email &&
            findByEmail(
                derivUser.email
            )
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Email already exists."

            });

        }

        // Hash password

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        // Create D-Pesa FX User

        const user = {

            id: uuidv4(),

            fullName:
                derivUser.fullName,

            nickname:
                derivUser.nickname,

            email:
                derivUser.email,

            phone,

            loginId:
                derivUser.loginId,

            currency:
                derivUser.currency,

            country:
                derivUser.country,

            accountType:
                derivUser.accountType,

            derivConnected: true,

            derivAccessToken:
                accessToken,

            password:
                hashedPassword,

            createdAt:
                new Date()

        };

        addUser(user);

        // Remove temporary signup session

        deleteSignupSession(
            signupSessionId
        );

        // Generate JWT

        const token = jwt.sign(

            {

                id: user.id,

                loginId:
                    user.loginId,

                email:
                    user.email

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );

        return res.status(201).json({

            success: true,

            message:
                "Account created successfully.",

            token,

            user: {

                id: user.id,

                fullName:
                    user.fullName,

                nickname:
                    user.nickname,

                email:
                    user.email,

                phone:
                    user.phone,

                loginId:
                    user.loginId,

                currency:
                    user.currency,

                country:
                    user.country,

                accountType:
                    user.accountType,

                derivConnected:
                    user.derivConnected

            }

        });

    }

    catch (err) {

        console.error(err);

        return res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

// =====================================
// LOGIN
// =====================================

exports.login = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user =
            findByEmail(email);

        if (!user) {

            return res.status(404).json({

                success: false,

                message:
                    "Account not found."

            });

        }

        const match =
            await bcrypt.compare(

                password,

                user.password

            );

        if (!match) {

            return res.status(401).json({

                success: false,

                message:
                    "Invalid password."

            });

        }

        const token = jwt.sign(

            {

                id: user.id,

                loginId:
                    user.loginId,

                email:
                    user.email

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "7d"

            }

        );

        return res.json({

            success: true,

            token,

            user: {

                id: user.id,

                fullName:
                    user.fullName,

                nickname:
                    user.nickname,

                email:
                    user.email,

                phone:
                    user.phone,

                loginId:
                    user.loginId,

                currency:
                    user.currency,

                country:
                    user.country,

                accountType:
                    user.accountType,

                derivConnected:
                    user.derivConnected

            }

        });

    }

    catch (err) {

        console.error(err);

        return res.status(500).json({

            success: false,

            message:
                err.message

        });

    }

};

// =====================================
// PROFILE
// =====================================

exports.profile = (req, res) => {

    const user =
        users.find(

            u => u.id === req.user.id

        );

    if (!user) {

        return res.status(404).json({

            success: false,

            message:
                "User not found."

        });

    }

    return res.json({

        success: true,

        user: {

            id: user.id,

            fullName:
                user.fullName,

            nickname:
                user.nickname,

            email:
                user.email,

            phone:
                user.phone,

            loginId:
                user.loginId,

            currency:
                user.currency,

            country:
                user.country,

            accountType:
                user.accountType,

            derivConnected:
                user.derivConnected

        }

    });

};