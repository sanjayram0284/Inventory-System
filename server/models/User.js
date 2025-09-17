const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: String,
    password: String,
    role: String // 'admin' or 'user'
});

const User = mongoose.model('User', UserSchema);

module.exports = User;
