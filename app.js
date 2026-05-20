//Loading Basic Modules
const express = require('express');
const http = require('http');
const https = require('https');
const fs = require('fs');
const compression = require('compression');
const basicAuth = require('express-basic-auth');


//express application
var app = express();

//Require .env
require('dotenv').config({ path: __dirname + '/.env' });

//Require MiddleWare
const cors = require("cors");

//require database connection
require("./database/index.js");

//parsing all request to JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));


//CORS options
const corsOptions = {
    origin: '*',
    //methods:'GET,PUT,POST'
}

//Cors
app.use(cors(corsOptions));

// Validate required environment variables
const requiredEnvVars = ['ACCESS_TOKEN_SECRET'];
requiredEnvVars.forEach(envVar => {
    if (!process.env[envVar]) {
        console.error(`ERROR: Missing required environment variable: ${envVar}`);
        process.exit(1);
    }
});

app.use("/api", require("./routes/user"));

//SSL
if (process.env.PRIV_KEY && process.env.FULL_CHAIN) {

    const httpsServer = https.createServer({
        key: fs.readFileSync(process.env.PRIV_KEY),
        cert: fs.readFileSync(process.env.FULL_CHAIN),
    }, app);

    httpsServer.listen(443, () => {
        console.log(`HTTPS Server running on port 443 on pid :- ${process.pid}`);
    });

}

//without SSL
else {
    const httpServer = http.createServer(app);

    httpServer.listen(8000, () => {
        console.log(`HTTP Server running on port 80 on pid :- ${process.pid}`);
    });
}