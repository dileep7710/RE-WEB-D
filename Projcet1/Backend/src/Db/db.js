//  yaha database se connect kiya gya h ya connect kiya jata h
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");



async function connectDB() {


    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
    }
    catch (err){
        console.error("Database connection error:", err);
    }

}

module.exports = connectDB;