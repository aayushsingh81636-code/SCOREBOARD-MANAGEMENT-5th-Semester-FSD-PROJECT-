
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const readline = require("readline/promises");

const Admin = require("./models/admin");

dotenv.config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function resetPassword() {
    try {
        const email = await rl.question("Enter your admin email: ");
        const newPassword = await rl.question("Enter your new password: ");

        if (newPassword.length < 8) {
            console.log("Password must be at least 8 characters.");
            return;
        }

        await mongoose.connect(process.env.MONGODB_URI);

        const admin = await Admin.findOne({
            email: email.trim().toLowerCase()
        });

        if (!admin) {
            console.log("Admin account not found!");
            return;
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        admin.password = hashedPassword;
        await admin.save();

        console.log("Admin password changed successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        rl.close();
        await mongoose.disconnect().catch(() => {});
    }
}

resetPassword();
