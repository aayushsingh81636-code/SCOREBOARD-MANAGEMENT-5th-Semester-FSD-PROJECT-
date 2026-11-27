
const mongoose = require("mongoose");

const tournamentSchema = new mongoose.Schema({

    tournamentName: {
        type: String,
        required: true,
        trim: true
    },

    location: {
        type: String,
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    endDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Upcoming", "Ongoing", "Completed"],
        default: "Upcoming"
    }

}, { timestamps: true });

module.exports = mongoose.model("Tournament", tournamentSchema);
