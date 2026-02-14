const mongoose = require("mongoose");

async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB connected");
    } catch (error) {
        console.error("mongoDB connection failed", error.message);
        process.exit(1);
    }
}



module.exports = connectDb;