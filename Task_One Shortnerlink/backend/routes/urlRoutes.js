const express = require("express");
const router = express.Router();
const Url = require('../models/Url.js');
const genrateCode = require('../utils/genrateCode.js');


router.post('/shorten', async (req, res) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({ message: "URL is required" });
        }

        let existing = await Url.findOne({ originalUrl });

        if (existing) {
            return res.json({
                shortUrl: `http://localhost:5000/${existing.shortCode}`
            });
        }

        const shortCode = genrateCode();

        const newUrl = new Url({
            originalUrl,
            shortCode
        });

        await newUrl.save();

        res.json({
          shortUrl: `http://localhost:5000/${shortCode}`
        });

    } catch (error) {
        console.error(error); // 👈 IMPORTANT (debug ke liye)
        res.status(500).json({ message: "Server Error" });
    }
});


router.get('/:code', async (req, res) => {
    try {
        const { code } = req.params;

        console.log("Code received:", code);

        const url = await Url.findOne({ shortCode: code });

        console.log("DB result:", url);

        if (url) {
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json({ message: "URL not found" });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router; 