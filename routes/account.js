const express = require('express');
const router = express.Router();
const User = require('../models/usersSchema'); 
const Article = require('../models/articleSchema');
const authenticate = require("../Middleware/authMiddleware");
const checkToken = require("../Middleware/checkToken");
const bcrypt = require('bcrypt');
const multer = require('multer');
const path = require('path');
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); 
    },
    filename: function (req, file, cb) {
        
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });
router.get("/profile", authenticate, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const articles = await Article.find({ authorId: req.user.id });
        const totalLikes = articles.reduce((sum, a) => sum + (a.likes || 0), 0);
        res.render("profileUser", { user, articles, totalLikes, moment: require('moment') });
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});

router.put("/profile/:id", authenticate, upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "cover", maxCount: 1 }
]), async (req, res) => {
    try {
        const { username, bio } = req.body;
        let updateData = { username, bio };

        if (req.files["avatar"]) {
            updateData.avatar = req.files["avatar"][0].filename;
        }
        if (req.files["cover"]) {
            updateData.cover = req.files["cover"][0].filename;
        }

        await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.redirect("/profile");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

router.get("/changePassword", authenticate, (req, res) => {
    res.render("changePass", { error: null });
});

router.put("/changePassword", authenticate, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user.id);

        const isMatch = await bcrypt.compare(currentPassword, user.password);

        if (!isMatch) {
            return res.render("changePass", { error: "Current password is incorrect" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await User.findByIdAndUpdate(req.user.id, { password: hashedPassword });

        res.redirect("/profile");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});
router.delete("/terminateAccount/:id", authenticate, async (req, res) => {
    try {
        await Article.deleteMany({ authorId: req.user.id });
        await User.findByIdAndDelete(req.user.id);
        res.redirect("/logout");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});
module.exports = router;