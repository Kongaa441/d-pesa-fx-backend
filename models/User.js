// =====================================
// Temporary In-Memory User Store
// Replace with PostgreSQL later
// =====================================

const users = [];

// =====================================
// Find By Login ID
// =====================================

function findByLoginId(loginId) {
    return users.find(user => user.loginId === loginId);
}

// =====================================
// Find By Email
// =====================================

function findByEmail(email) {

    if (!email) return null;

    return users.find(
        user =>
            user.email &&
            user.email.toLowerCase() === email.toLowerCase()
    );

}

// =====================================
// Find By Phone
// =====================================

function findByPhone(phone) {

    if (!phone) return null;

    return users.find(
        user => user.phone === phone
    );

}

// =====================================
// Find By ID
// =====================================

function findById(id) {

    return users.find(
        user => user.id === id
    );

}

// =====================================
// Add User
// =====================================

function addUser(user) {

    users.push(user);

    return user;

}

module.exports = {

    users,

    addUser,

    findById,

    findByEmail,

    findByPhone,

    findByLoginId

};