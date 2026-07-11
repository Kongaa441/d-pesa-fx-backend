const crypto = require("crypto");

// =====================================
// PKCE STORE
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

// =====================================
// Save PKCE
// =====================================

function savePKCE(state, codeVerifier) {

    pkceStore.set(state, codeVerifier);

    console.log("================================");
    console.log("PKCE SAVED");
    console.log("State:", state);
    console.log("Store Size:", pkceStore.size);
    console.log("================================");
}

// =====================================
// Get PKCE
// =====================================

function getPKCE(state) {

    console.log("================================");
    console.log("LOOKING FOR PKCE");
    console.log("State:", state);
    console.log("Store Size:", pkceStore.size);
    console.log("================================");

    return pkceStore.get(state);
}

// =====================================
// Delete PKCE
// =====================================

function deletePKCE(state) {

    pkceStore.delete(state);

    console.log("================================");
    console.log("PKCE REMOVED");
    console.log("Store Size:", pkceStore.size);
    console.log("================================");
}

module.exports = {

    generatePKCE,

    savePKCE,

    getPKCE,

    deletePKCE,

    pkceStore

};