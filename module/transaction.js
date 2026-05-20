//Require Modules
var mongoose = require("mongoose");

//Making Schema
const transaction_schema = new mongoose.Schema({

    transaction_id: {
        type: String,
        required: true,
        unique: true
    },

    wallet_id: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    amount: {
        type: mongoose.Decimal128,
        required: true,
        default: 0,
        get: (value) => value ? parseFloat(value.toString()).toFixed(4) : '0.0000'
    },

    created_at: {
        type: Date,
        default: Date.now
    },

    transaction_type: {
        type: String,
        enum: ['CREDIT', 'DEBIT'],
        required: true
    },

});


//Exporting Schema
var transactions = mongoose.model('transactions', transaction_schema);
module.exports = { transactions };