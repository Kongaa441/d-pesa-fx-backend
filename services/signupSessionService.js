const { v4: uuidv4 } = require("uuid");

// =====================================
// Temporary Signup Session Store
// Replace with Redis or Database later
// =====================================

const signupSessions = new Map();

// Session lifetime (10 minutes)
const SESSION_TTL = 10 * 60 * 1000;

// =====================================
// Create Signup Session
// =====================================

function createSignupSession(data) {

    const signupSessionId = uuidv4();

    signupSessions.set(signupSessionId, {
        ...data,
        createdAt: Date.now()
    });

    return signupSessionId;

}

// =====================================
// Get Signup Session
// =====================================

function getSignupSession(signupSessionId) {

    const session = signupSessions.get(signupSessionId);

    if (!session) {
        return null;
    }

    // Expire old sessions
    if (Date.now() - session.createdAt > SESSION_TTL) {

        signupSessions.delete(signupSessionId);

        return null;

    }

    return session;

}

// =====================================
// Delete Signup Session
// =====================================

function deleteSignupSession(signupSessionId) {

    signupSessions.delete(signupSessionId);

}

// =====================================
// Cleanup Expired Sessions
// =====================================

setInterval(() => {

    const now = Date.now();

    for (const [id, session] of signupSessions.entries()) {

        if (now - session.createdAt > SESSION_TTL) {

            signupSessions.delete(id);

        }

    }

}, 60 * 1000);

module.exports = {

    createSignupSession,
    getSignupSession,
    deleteSignupSession

};