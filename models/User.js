const users = [];

function findByLoginId(loginId) {
    return users.find(user => user.loginId === loginId);
}

function findByEmail(email) {
    return users.find(
        user =>
            user.email &&
            email &&
            user.email.toLowerCase() === email.toLowerCase()
    );
}

function addUser(user) {
    users.push(user);
    return user;
}

module.exports = {
    users,
    findByLoginId,
    findByEmail,
    addUser
};