const crypto = require("crypto");

// =====================================
// Temporary PKCE Store
// Replace with Redis or Database in production
// =====================================

const pkceStore = new Map();

// =====================================
// Base64 URL Encode
// =====================================

function base64UrlEncode(buffer) {

    return buffer
        .toString("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=/g, "");

}

// =====================================
// Generate PKCE
// =====================================

function generatePKCE() {

    const codeVerifier = base64UrlEncode(
        crypto.randomBytes(64)
    );

    const codeChallenge = base64UrlEncode(
        crypto
            .createHash("sha256")
            .update(codeVerifier)
            .digest()
    );

    return {
        codeVerifier,
        codeChallenge
    };

}

module.exports = {

    pkceStore,

    generatePKCE

};