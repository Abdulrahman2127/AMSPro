const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/usersSchema");
const Article = require("./models/articleSchema");
const app = express();
const PORT = process.env.PORT || 3000;
const moment = require('moment');
const methodOverride = require('method-override');
const authRoutes = require('./routes/auth');
const articleRoutes = require('./routes/articles'); 
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
require('dotenv').config();
app.use('/uploads', express.static('uploads'));

app.use(cookieParser());


// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));
app.use(methodOverride('_method'));
app.set("view engine", "ejs");



// Database Connection
mongoose
    .connect(
        process.env.MONGODB_URL
)
    .then(() => console.log("Connected successfully"))
    .catch(err => console.log("DB connection error:", err));


app.use(authRoutes);
app.use(articleRoutes);
app.use(require('./routes/account'));



app.listen(port, () => console.log(`Server running at http://localhost:${port}/`));
