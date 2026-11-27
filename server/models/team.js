
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
    teamName: {
        type: String,
        required: true,
        unique: true
    },

    teamLogo: {
        type: String,
        default: ""
    },

    matchesPlayed: {
        type: Number,
        default: 0
    },

    wins: {
        type: Number,
        default: 0
    },

    losses: {
        type: Number,
        default: 0
    }
});

module.exports = mongoose.model("Team", teamSchema);
