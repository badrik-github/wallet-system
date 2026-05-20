//library
const mongoose = require('mongoose');

// Load environment variables
require('dotenv').config();

//database connection link from .env
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/boiler';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });

//connection
const connection = mongoose.connection;

//event listeners
connection.on('error', () => console.log("error connecting database"));

connection.once('open', async () => {
    console.log("Database connected");
});


//exporting connection
module.exports = connection;

