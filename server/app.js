const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Smart Placement Portal Backend Running 🚀");
});

module.exports = app;