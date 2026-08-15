const Url = require("../models/url.model");
const generateUniqueShortCode = require("./shortCode.service");
// Create a new short URL
const createShortUrlService = async (originalUrl) => {
    // Check if URL already exists
    const existingUrl = await Url.findOne({ originalUrl });

    if (existingUrl) {
        return {
            isExisting: true,
            url: existingUrl,
        };
    }

    // Generate unique short code
    const shortCode = await generateUniqueShortCode();

    // Create new URL
    const newUrl = await Url.create({
        originalUrl,
        shortCode,
    });

    return {
        isExisting: false,
        url: newUrl,
    };
};

// Get original URL for redirection and increment clicks
const getOriginalUrlService = async (shortCode) => {
    const url = await Url.findOne({ shortCode });

    if (!url) {
        return null;
    }

    url.clicks += 1;
    await url.save();

    return url;
};

// Get URL analytics without incrementing clicks
const getUrlAnalyticsService = async (shortCode) => {
    const url = await Url.findOne({ shortCode });

    if (!url) {
        return null;
    }

    return url;
};

module.exports = {
    createShortUrlService,
    getOriginalUrlService,
    getUrlAnalyticsService,
};