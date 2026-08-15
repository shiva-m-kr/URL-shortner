const express = require("express");
const cors = require("cors");

const urlRoutes = require("./routes/url.routes");
const { redirectToOriginalUrl } = require("./controllers/url.controller");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "URL Shortener API is running ",
    });
});

// API Routes
app.use("/api/url", urlRoutes);

// Redirect Route
app.get("/:shortCode", redirectToOriginalUrl);

module.exports = app;
