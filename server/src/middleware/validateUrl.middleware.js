const validateUrl = (req, res, next) => {
    const { originalUrl } = req.body;

    // Check if URL is provided
    if (!originalUrl) {
        return res.status(400).json({
            success: false,
            message: "Original URL is required",
        });
    }

    // Check if URL is a string
    if (typeof originalUrl !== "string") {
        return res.status(400).json({
            success: false,
            message: "Original URL must be a string",
        });
    }

    // Remove leading/trailing spaces
    const trimmedUrl = originalUrl.trim();

    // Check for empty string
    if (trimmedUrl.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Original URL cannot be empty",
        });
    }

    let parsedUrl;

    // Validate URL format
    try {
        parsedUrl = new URL(trimmedUrl);
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: "Invalid URL format",
        });
    }

    // Allow only HTTP and HTTPS
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        return res.status(400).json({
            success: false,
            message: "Only HTTP and HTTPS URLs are allowed",
        });
    }

    // Replace with trimmed value
    req.body.originalUrl = trimmedUrl;

    next();
};

module.exports = validateUrl;