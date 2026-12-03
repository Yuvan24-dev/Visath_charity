// Usage: npm run hash -- "TheAdminPassword"
const bcrypt = require("bcryptjs");
const pw = process.argv[2];
if (!pw || pw.length < 8) {
  console.error("Give a password of at least 8 characters.");
  process.exit(1);
}
const hash = bcrypt.hashSync(pw, 12);
console.log("\npasswordHash:", hash, "\n");
console.log(
  'Paste into mongosh / Atlas "Insert Document" (collection: users):\n',
);
console.log(
  JSON.stringify(
    {
      name: "Admin",
      email: "admin@example.org",
      passwordHash: hash,
      role: "admin",
      active: true,
    },
    null,
    2,
  ),
);
