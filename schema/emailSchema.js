const mongoose = require('mongoose');

const emailScheme = mongoose.Schema({
    name: { type: String, required: true},
    subject: { type: String, required: true},
    description : { type: String },
    is_active: { type: Boolean, default: true },
    added_at: { type: Date, default: new Date() },
    updated_at: { type: Date, default: new Date() }
});

module.exports = Role = mongoose.model('email-template', emailScheme);