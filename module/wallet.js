//Require Modules
var mongoose = require("mongoose");

//Making Schema
const wallet_schema = new mongoose.Schema({

    wallet_id: {
        type: String,
        required: true,
        unique: true
    },

    balance: {
        type: mongoose.Decimal128,
        required: true,
        default: 0,
        get: (value) => value ? parseFloat(value.toString()).toFixed(4) : '0.0000'
    },

    full_name: {
        type: String,
        required: true,
        trim: true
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
var wallets = mongoose.model('wallets', wallet_schema);
module.exports = { wallets };