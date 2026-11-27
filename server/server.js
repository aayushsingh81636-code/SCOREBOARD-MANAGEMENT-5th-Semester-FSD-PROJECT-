


const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Import team routes
const playerRoutes = require("./routes/playerRoutes");
const teamRoutes = require("./routes/teamRoutes");
const tournamentRoutes = require("./routes/tournamentRoutes");
const matchRoutes = require("./routes/matchRoutes");
const leaderboardRoutes = require("./routes/leaderboardRoutes");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Register team routes
// Public routes
app.use("/api/auth", authRoutes);
app.use("/api/leaderboard", leaderboardRoutes);

// Protected routes
app.use("/api/teams", authMiddleware, teamRoutes);
app.use("/api/players", authMiddleware, playerRoutes);
app.use("/api/tournaments", authMiddleware, tournamentRoutes);
app.use("/api/matches", authMiddleware, matchRoutes);
// Test API
app.get("/", (req, res) => {
    res.send("Scoreboard Management System Backend is Running!");
});

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Atlas Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });
