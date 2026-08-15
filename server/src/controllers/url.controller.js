const {
    createShortUrlService,
    getOriginalUrlService,
    getUrlAnalyticsService,
} = require("../services/url.service");

const createShortUrl = async (req, res) => {
    try {
        const { originalUrl } = req.body;

        // Validate request
        if (!originalUrl) {
            return res.status(400).json({
                success: false,
                message: "Original URL is required",
            });
        }

        const result = await createShortUrlService(originalUrl);

        if (result.isExisting) {
            return res.status(200).json({
                success: true,
                message: "URL already shortened",
                data: {
                    originalUrl: result.url.originalUrl,
                    shortCode: result.url.shortCode,
                    shortUrl: `${process.env.BASE_URL}/${result.url.shortCode}`,
                },
            });
        }

        return res.status(201).json({
            success: true,
            message: "Short URL created successfully",
            data: {
                originalUrl: result.url.originalUrl,
                shortCode: result.url.shortCode,
                shortUrl: `${process.env.BASE_URL}/${result.url.shortCode}`,
            },
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const redirectToOriginalUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await getOriginalUrlService(shortCode);

        if (!url) {
            return res.status(404).json({
                success: false,
                message: "Short URL not found",
            });
        }

        return res.redirect(url.originalUrl);

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

const getUrlAnalytics = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await getUrlAnalyticsService(shortCode);

        if (!url) {
            return res.status(404).json({
                success: false,
                message: "Short URL not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "URL details fetched successfully",
            data: {
                originalUrl: url.originalUrl,
                shortCode: url.shortCode,
                clicks: url.clicks,
                createdAt: url.createdAt,
                updatedAt: url.updatedAt,
            },
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    createShortUrl,
    redirectToOriginalUrl,
    getUrlAnalytics,
};