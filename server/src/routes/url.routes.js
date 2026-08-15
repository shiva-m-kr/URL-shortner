const express = require("express");
const {
    createShortUrl,
    getUrlAnalytics,
} = require("../controllers/url.controller");

const validateUrl = require("../middleware/validateUrl.middleware");

const router = express.Router();

router.post("/", validateUrl, createShortUrl);
router.get("/:shortCode", getUrlAnalytics);

module.exports = router;