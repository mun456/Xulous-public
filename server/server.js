
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve the main Xulous homepage and root files
app.use(express.static(path.join(__dirname, "..")));

// Serve Hardware Academy
app.use("/hardware", express.static(path.join(__dirname, "../tutor/hardware")));

// Serve Coding and Computer Science Academy
app.use("/academy", express.static(path.join(__dirname, "../academy")));

// Backend status
app.get("/api/status", (req, res) => {
    res.json({
        status: "online",
        project: "Xulous",
        message: "Xulous educational platform is running!"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("--------------------------------");
    console.log("XULOUS SERVER IS RUNNING!");
    console.log(`Homepage: http://localhost:${PORT}`);
    console.log(`Hardware: http://localhost:${PORT}/hardware/hardware.html`);
    console.log(`Coding: http://localhost:${PORT}/academy/coding.html`);
    console.log("--------------------------------");
});
