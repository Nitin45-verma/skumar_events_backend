const express = require('express');
const cookie =  require("cookie-parser")
const Routes = require('./routes/userRoutes');
const app = express();
app.use(cookie());
app.use(express.json());

app.use("/api", Routes);


module.exports = app;