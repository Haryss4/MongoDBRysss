const mongose = require('mongoose');

const userchema = new mongose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
  role: { type: String, enum: ['admin', 'member'], default: 'member' },
});

module.exports = mongose.model('User', userchema);
