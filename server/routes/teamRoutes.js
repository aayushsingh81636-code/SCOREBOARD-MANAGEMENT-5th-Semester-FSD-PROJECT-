
const express = require("express");
const router = express.Router();

const Team = require("../models/team");

// API to add a new team
router.post("/add", async (req, res) => {
    try {
        const { teamName, teamLogo } = req.body;

        const newTeam = new Team({
            teamName,
            teamLogo
        });

        await newTeam.save();

        res.status(201).json({
            message: "Team added successfully!",
            team: newTeam
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding team",
            error: error.message
        });
    }
});

// API to get all teams
router.get("/", async (req, res) => {
    try {
        const teams = await Team.find();

        res.status(200).json(teams);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching teams",
            error: error.message
        });
    }
});

module.exports = router;
