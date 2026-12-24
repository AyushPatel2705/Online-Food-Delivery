// configure express & middleware

// import package
// create express app
// configure middleware 
// middleware is a function that run betn request and response
// export app

const express = require("express");
const app = express();

const cors = require("cors");

app.use(cors());
app.use(express.json())

module.exports = app
