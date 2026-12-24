console.log("Hello Node!");

const crypto = require("crypto");

const text = "Geek";

const hash = crypto
    .createHash("sha256")
    .update(text)
    .digest("hex");

console.log(hash);