
const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({

    tournament: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tournament",
        required: true
    },

    team1: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    team2: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    },

    matchDate: {
        type: Date,
        required: true
    },

    venue: {
        type: String,
        default: ""
    },

    team1Score: {
        type: Number,
        default: 0
    },

    team2Score: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        enum: ["Scheduled", "Live", "Completed"],
        default: "Scheduled"
    }

}, { timestamps: true });

module.exports = mongoose.model("Match", matchSchema);
