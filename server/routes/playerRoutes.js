
const express = require("express");
const router = express.Router();

const Player = require("../models/player");
const Team = require("../models/team");

// API to add a new player
router.post("/add", async (req, res) => {
    try {
        const { playerName, jerseyNumber, position, team } = req.body;

        // Check whether the team exists
        const existingTeam = await Team.findById(team);

        if (!existingTeam) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        const newPlayer = new Player({
            playerName,
            jerseyNumber,
            position,
            team
        });

        await newPlayer.save();

        res.status(201).json({
            message: "Player added successfully!",
            player: newPlayer
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding player",
            error: error.message
        });
    }
});

// API to get all players
router.get("/", async (req, res) => {
    try {
        const players = await Player.find().populate("team", "teamName");

        res.status(200).json(players);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching players",
            error: error.message
        });
    }
});

module.exports = router;
