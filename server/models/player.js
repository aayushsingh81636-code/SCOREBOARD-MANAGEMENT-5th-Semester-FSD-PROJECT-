
const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
    playerName: {
        type: String,
        required: true,
        trim: true
    },

    jerseyNumber: {
        type: Number
    },

    position: {
        type: String,
        default: ""
    },

    team: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Player", playerSchema);
