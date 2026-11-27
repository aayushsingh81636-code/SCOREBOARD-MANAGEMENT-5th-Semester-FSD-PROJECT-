
const express = require("express");
const router = express.Router();

const Match = require("../models/match");
const Team = require("../models/team");
const Tournament = require("../models/tournament");

// Create a new match
router.post("/add", async (req, res) => {
    try {
        const {
            tournament,
            team1,
            team2,
            matchDate,
            venue
        } = req.body;

        if (team1 === team2) {
            return res.status(400).json({
                message: "A team cannot play against itself"
            });
        }

        const existingTournament = await Tournament.findById(tournament);
        const existingTeam1 = await Team.findById(team1);
        const existingTeam2 = await Team.findById(team2);

        if (!existingTournament || !existingTeam1 || !existingTeam2) {
            return res.status(404).json({
                message: "Tournament or team not found"
            });
        }

        const newMatch = new Match({
            tournament,
            team1,
            team2,
            matchDate,
            venue
        });

        await newMatch.save();

        res.status(201).json({
            message: "Match created successfully!",
            match: newMatch
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating match",
            error: error.message
        });
    }
});

// Get all matches
router.get("/", async (req, res) => {
    try {
        const matches = await Match.find()
            .populate("tournament", "tournamentName")
            .populate("team1", "teamName")
            .populate("team2", "teamName");

        res.status(200).json(matches);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching matches",
            error: error.message
        });
    }
});

// Update match score and status
router.put("/update/:id", async (req, res) => {
    try {
        const { team1Score, team2Score, status } = req.body;

        const updatedMatch = await Match.findByIdAndUpdate(
            req.params.id,
            { team1Score, team2Score, status },
            { new: true, runValidators: true }
        );

        if (!updatedMatch) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        res.status(200).json({
            message: "Match updated successfully!",
            match: updatedMatch
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating match",
            error: error.message
        });
    }
});

module.exports = router;
