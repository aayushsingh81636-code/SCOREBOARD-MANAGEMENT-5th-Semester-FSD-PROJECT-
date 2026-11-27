
const express = require("express");
const router = express.Router();

const Team = require("../models/team");
const Match = require("../models/match");

// Get leaderboard
router.get("/", async (req, res) => {
    try {
        // Fetch all teams
        const teams = await Team.find();

        // Fetch only completed matches
        const matches = await Match.find({
            status: "Completed"
        });

        // Calculate team statistics
        const leaderboard = teams.map((team) => {
            let matchesPlayed = 0;
            let wins = 0;
            let losses = 0;
            let draws = 0;
            let points = 0;

            matches.forEach((match) => {
                const isTeam1 = match.team1.toString() === team._id.toString();
                const isTeam2 = match.team2.toString() === team._id.toString();

                if (!isTeam1 && !isTeam2) return;

                matchesPlayed++;

                if (match.team1Score === match.team2Score) {
                    draws++;
                    points += 1;
                } else if (
                    (isTeam1 && match.team1Score > match.team2Score) ||
                    (isTeam2 && match.team2Score > match.team1Score)
                ) {
                    wins++;
                    points += 2;
                } else {
                    losses++;
                }
            });

            return {
                teamName: team.teamName,
                matchesPlayed,
                wins,
                losses,
                draws,
                points
            };
        });

        // Sort by points (highest first)
        leaderboard.sort((a, b) => b.points - a.points);

        res.status(200).json(leaderboard);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching leaderboard",
            error: error.message
        });
    }
});

module.exports = router;
