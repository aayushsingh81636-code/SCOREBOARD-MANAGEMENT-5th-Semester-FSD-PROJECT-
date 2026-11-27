
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const readline = require("readline/promises");
const Admin = require("./models/admin");

dotenv.config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function changeEmail() {
    try {
        const oldEmail = await rl.question("Enter current admin email: ");
        const newEmail = await rl.question("Enter new admin email: ");

        await mongoose.connect(process.env.MONGODB_URI);

        const admin = await Admin.findOne({
            email: oldEmail.trim().toLowerCase()
        });

        if (!admin) {
            console.log("Admin account not found!");
            return;
        }

        const existingAdmin = await Admin.findOne({
            email: newEmail.trim().toLowerCase()
        });

        if (existingAdmin) {
            console.log("This email is already registered!");
            return;
        }

        admin.email = newEmail.trim().toLowerCase();
        await admin.save();

        console.log("Admin email changed successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        rl.close();
        await mongoose.disconnect().catch(() => {});
    }
}

changeEmail();
