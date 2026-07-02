const express = require("express");

const router = express.Router();

const derivController = require("../controllers/derivController");
const callbackController = require("../controllers/callbackController");

// Generate OAuth URL
router.get("/connect", derivController.connect);

// OAuth callback
router.get("/callback", callbackController.callback);

module.exports = router;