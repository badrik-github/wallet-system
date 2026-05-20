/**
Project: PU-buddy apis 
version : v0.1
author : @badrik-github , @jimishio
desc : DB Connection file
*/

//libraries
const express = require('express');
const { createUser, loginUser, getUser } = require('../controller/user');
const { authenticateUser } = require('../middleware/authentication.js');
const router = express.Router();

//Create user
router.post("/v1/user",  createUser);

//Login user
router.post("/v1/login", loginUser);

//Get user by ID
router.get("/v1/user/:user_id", authenticateUser, getUser);


module.exports = router