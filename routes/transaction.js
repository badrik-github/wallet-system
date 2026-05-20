//libraries
const express = require('express');
const { perfromTransaction,getTransactions } = require('../controller/transaction.js');
const router = express.Router();

//set up wallet
router.post("/transact/:wallet_id",  perfromTransaction);

//Get user by ID
router.get("/transactions", getTransactions);

module.exports = router