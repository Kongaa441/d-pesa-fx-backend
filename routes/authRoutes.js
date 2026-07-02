const express = require("express");

const router = express.Router();

const auth = require("../controllers/authController");

const { verifyToken } = require("../middleware/auth");

// =====================================
// Complete Signup After Deriv OAuth
// =====================================

router.post(
    "/complete-signup",
    auth.completeSignup
);

// =====================================
// Login Existing User
// =====================================

router.post(
    "/login",
    auth.login
);

// =====================================
// Logged-in User Profile
// =====================================

router.get(
    "/profile",
    verifyToken,
    auth.profile
);

module.exports = router;