const express = require('express');
const router = express.Router();
const User = require('../models/usersSchema');
const Article = require('../models/articleSchema');
const moment = require('moment');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
require('dotenv').config();
const SECRET_KEY = process.env.password_jwt;
const authenticate = require("../Middleware/authMiddleware");
const checkToken = require("../Middleware/checkToken");
const { check, validationResult } = require("express-validator");

function generateToken(userId) {
    return jwt.sign({ id: userId }, SECRET_KEY, { expiresIn: "1h" });
}

router.get("/", checkToken, (req, res) => {
    res.render("welcome", { user: req.user });
});

router.get("/login", (req, res) => {
    res.render("login", { error: null });
});

router.get("/signup", (req, res) => {
    res.render("signup", {
        emailError: null,
        message: null,
        validationErrors: []
    });
});


router.get("/learnmore", (req, res) => {
    res.render("content");

});

router.post("/login", async (req, res) => {
    try {
        const existingUser = await User.findOne({ username: req.body.username });
        if (!existingUser) {
            return res.render("login", { error: "Invalid username" });
        }

        const isMatch = await bcrypt.compare(req.body.password, existingUser.password);
        if (!isMatch) {
            return res.render("login", { error: "Invalid password!" });
        }

        const token = generateToken(existingUser._id);
        res.cookie("token", token, {
            httpOnly: true,
            secure: true,
            sameSite: "Strict",
            maxAge: 60 * 60 * 1000
        });

        res.redirect("/home");
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
});

router.post("/signup", [
    check("email", "Please provide a valid email").isEmail(),
    check("password")
        .isLength({ min: 10 })
        .withMessage("Password must be at least 10 characters long")
        .matches(/[A-Za-z]/)
        .withMessage("Password must contain letters")
        .matches(/[0-9]/)
        .withMessage("Password must contain a number")],
    async (req, res) => {
        try {
            const objError = validationResult(req);
            if (!objError.isEmpty()) {
                return res.render("signup", {
                    emailError: null,
                    message: null,
                    validationErrors: objError.array()
                });
            }

            if (req.body.password === req.body.confirm_password) {
                const existingUser = await User.findOne({ email: req.body.email });

                if (existingUser) {
                    return res.render("signup", {
                        emailError: "Email already exists!",
                        message: null,
                        validationErrors: []
                    });
                } else {
                    const hashedPassword = await bcrypt.hash(req.body.password, 10);

                    const newUser = new User({
                        ...req.body,
                        password: hashedPassword
                    });

                    await newUser.save();
                    const token = generateToken(newUser._id);
                    res.cookie("token", token, {
                        httpOnly: true,
                        secure: true,
                        sameSite: "Strict",
                        maxAge: 60 * 60 * 1000
                    });

                    res.redirect("/home");
                }
            } else {
                res.render("signup", {
                    message: "Passwords do not match!",
                    emailError: null,
                    validationErrors: []
                });
            }
        } catch (error) {
            console.log(error);
            res.status(500).send("Server Error");
        }
    });
router.get("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/");
});
module.exports = router;