import bcrypt from "bcryptjs";

const hash = bcrypt.hashSync("mubakid.id", 10);
console.log("Hashed password:", hash);

