const express = require("express");

const router = express.Router();

const affiliateController =
require("../controllers/affiliateController");

router.get(

    "/deriv",

    affiliateController.getAffiliateLink

);

module.exports = router;