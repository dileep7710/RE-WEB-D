// server ko start karna

require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/Db/db");

connectDB();

app.listen(3000, () => {
    console.log("server is running on port 3000");
});