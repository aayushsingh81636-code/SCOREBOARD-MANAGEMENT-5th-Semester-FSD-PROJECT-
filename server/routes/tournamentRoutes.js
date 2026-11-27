
const express = require("express");
const router = express.Router();

const Tournament = require("../models/tournament");

// Add tournament
router.post("/add", async (req, res) => {
    try {
        const { tournamentName, startDate, endDate } = req.body;

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        const newTournament = new Tournament({
            tournamentName,
            startDate,
            endDate
        });

        await newTournament.save();

        res.status(201).json({
            message: "Tournament added successfully!",
            tournament: newTournament
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding tournament",
            error: error.message
        });
    }
});

// Get all tournaments
router.get("/", async (req, res) => {
    try {
        const tournaments = await Tournament.find();
        res.status(200).json(tournaments);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching tournaments",
            error: error.message
        });
    }
});

module.exports = router;
