const mongoose = require("mongoose");

const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/mathdb", {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connect");
    } catch(err){
        console.log("DB connection err:", err);
    }
}

module.exports = { connectDB };