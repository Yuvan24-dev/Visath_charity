require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  rl.question("Admin email: ", (email) => {
    rl.question("Password to test: ", async (password) => {
      try {
        const user = await mongoose.connection.collection("users").findOne({
          email: email.toLowerCase().trim(),
          active: { $ne: false },
        });

        console.log("User found:", Boolean(user));
        console.log("Role:", user?.role ?? "not found");

        const matches = user
          ? await bcrypt.compare(password, user.passwordHash)
          : false;

        console.log("Password matches stored hash:", matches);
      } catch (error) {
        console.error("Check failed:", error.message);
      } finally {
        rl.close();
        await mongoose.disconnect();
      }
    });
  });
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
