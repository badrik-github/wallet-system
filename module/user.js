/**
Project: PU-buddy apis 
version : v0.1
author : @badrik-github , @jimishio
desc : Schema for users.
*/

//Require Modules
var mongoose = require("mongoose");

//Making Schema
const user_schema = new mongoose.Schema({

    uuid: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    first_name: {
        type: String,
        required: true,
        trim: true
    },

    last_name: {
        type: String,
        required: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    created_at: {
        type: Date,
        default: Date.now
    },

    updated_at: {
        type: Date,
        default: Date.now
    },

    is_deleted: {
        type: Boolean,
        default: false
    },

    deleted_at: {
        type: Date,
        default: null
    }

});


//Exporting Schema
var users = mongoose.model('users', user_schema);
module.exports = { users };