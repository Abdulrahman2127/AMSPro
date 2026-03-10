const jwt = require("jsonwebtoken");
require('dotenv').config(); 
const SECRET_KEY = process.env.password_jwt; 

function checkToken(req, res, next) {
    const token = req.cookies.token;
    
    if (!token) {
        req.user = null; 
        return next(); 
    }

    try {
        const verified = jwt.verify(token, SECRET_KEY);
        req.user = verified;
        next();
    } catch (err) {
        res.clearCookie("token");
        req.user = null;
        next();
    }
}
module.exports = checkToken;
