const { v4: uuidv4 } = require("uuid");

// Temporary signup sessions.
// Replace with Redis or a database in production.
const sessions = new Map();

function createSignupSession(data) {
    const sessionId = uuidv4();

    sessions.set(sessionId, {
        ...data,
        createdAt: Date.now()
    });

    return sessionId;
}

function getSignupSession(sessionId) {
    return sessions.get(sessionId);
}

function deleteSignupSession(sessionId) {
    sessions.delete(sessionId);
}

module.exports = {
    createSignupSession,
    getSignupSession,
    deleteSignupSession
};