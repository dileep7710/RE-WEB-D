require("dotenv").config();
const mongoose = require("mongoose");
require("dns").setServers(["8.8.8.8", "8.8.4.4"]);

async function seed() {
    const local = await mongoose.createConnection("mongodb://127.0.0.1:27017/wanderlust").asPromise();
    const atlas = await mongoose.createConnection(process.env.ATLASDB_URL).asPromise();

    const data = await local.collection("listings").find().toArray();
    const users = await atlas.collection("users").find().toArray();
    const categories = ["trending", "rooms", "iconic cities", "mountains", "castles", "pools", "camping", "farms", "arctic", "deserts"];

    data.forEach((item, i) => {
        delete item._id;
        item.owner = users[i % users.length]._id;
        item.category = item.category || categories[i % categories.length];
    });

    await atlas.collection("listings").deleteMany({});
    await atlas.collection("listings").insertMany(data);

    console.log("All 35 listings successfully uploaded to Atlas!");
    process.exit(0);
}

seed();
