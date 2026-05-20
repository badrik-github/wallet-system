//libraries
const express = require('express');
const { createWallet,getWallet } = require('../controller/wallet.js');
const router = express.Router();

//set up wallet
router.post("/setup",  createWallet);

//Get user by ID
router.get("/wallet/:wallet_id", getWallet);

module.exports = router