const config = require("../config/appConfig");

exports.getAffiliateLink = (req, res) => {

    res.json({

        success: true,

        url: config.DERIV_AFFILIATE_URL

    });

};
