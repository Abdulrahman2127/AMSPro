const jwt = require("jsonwebtoken");
require('dotenv').config();
const SECRET_KEY = process.env.password_jwt;
function authenticate(req, res, next) {
    const token = req.cookies.token;
    if (!token) {

        return res.redirect("/login");
    }
    try {
        const verified = jwt.verify(token, SECRET_KEY);
        req.user = verified;
        next();
    } catch (err) {
        res.clearCookie("token");
        return res.status(403).send("Token invalid or expired");
    }}
module.exports = authenticate;