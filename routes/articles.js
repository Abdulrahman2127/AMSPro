const express = require('express');
const router = express.Router();
const User = require('../models/usersSchema');
const Article = require('../models/articleSchema');
const authenticate = require("../Middleware/authMiddleware");
const checkToken = require("../Middleware/checkToken");
const moment = require('moment');
const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.password_jwt;


router.get("/home", async (req, res) => {
    try {
        const allArticles = await Article.find();
        const token = req.cookies.token;
        let user = null;
        if (token) {
            try {
                const decoded = jwt.verify(token, process.env.password_jwt);
                user = await User.findById(decoded.id);
            } catch (e) {
                user = null;
            }
        }

        const articlesWithAvatar = await Promise.all(allArticles.map(async (article) => {
            const author = await User.findById(article.authorId);
            return {
                ...article.toObject(),
                authorAvatar: author ? author.avatar : null
            };
        }));

        res.render("home", { articles: articlesWithAvatar, moment: moment, user: user });
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
});
router.get("/createItem", (req, res) => {
    res.render("creatIteam");
});

router.post("/createItem", authenticate, async (req, res) => {
    try {
        const article = new Article({
            title: req.body.title,
            summary: req.body.summary,
            author: req.body.author,
            content: req.body.content,
            authorId: req.user.id
        });

        await article.save();
        res.redirect("/home");
    } catch (error) {
        console.log(error);
        res.status(500).send("Server Error");
    }
});
router.get("/readmore/:id", async (req, res) => {

    try {
        const content = await Article.findById(req.params.id);
        if (!content) {
            return res.status(404).send("Article Not Found");
        }
        res.render("readmore", { content: content, moment: moment });
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }



});

router.delete("/delete/:id", async (req, res) => {

    try {

        await Article.findByIdAndDelete(req.params.id);

        res.redirect("/home");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }


})
router.get('/edit/:id', async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);

        res.render('edit', { article: article });
    } catch (err) {
        res.redirect('/');
    }
});
router.put('/edit/:id', async (req, res) => {
    try {
        const { title, summary, author } = req.body;

        await Article.findByIdAndUpdate(req.params.id, {
            title,
            summary,
            author
        });

        res.redirect('/home');
    } catch (err) {
        res.render('edit', { article: req.body, error: 'An error occurred during the update' });
    }
});

router.post("/like/:id", authenticate, async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        const userId = req.user.id;

        if (article.likedBy.includes(userId)) {
            // User has already liked the article, so we remove the like
            article.likes -= 1;
            article.likedBy = article.likedBy.filter(id => id !== userId);
            await article.save();
            return res.json({ success: true, liked: false, likes: article.likes });
        }

        // User has not liked the article yet, so we add the like
        article.likes += 1;
        article.likedBy.push(userId);
        await article.save();

        res.json({ success: true, liked: true, likes: article.likes });
    } catch (err) {
        res.status(500).json({ success: false });
    }
});
router.get("/user/:id", async (req, res) => {   
    try {
        const profileUser = await User.findById(req.params.id);
        if (!profileUser) {
            return res.status(404).send("User Not Found");
        }
        const articles = await Article.find({ authorId: req.params.id });
        res.render("publicProfile", { profileUser, articles, moment, user: null });
    }
    catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});
module.exports = router;