const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");



async function connectDB() {

    await mongoose.connect("mongodb+srv://yt:mYXsP9ji9uqpZnYs@yt-complete-backend.hd97vwa.mongodb.net/halley");


    console.log("Connected to DB");
}

module.exports = connectDB;