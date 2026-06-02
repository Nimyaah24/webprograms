
// 6
const mongoose = require('mongoose')

// 15
require('dotenv').config()

// 11
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.Mongo_url)
        console.log("mongodb connected");
        
    } catch (err) {
console.log("mongodb not connected");

    }
}
// 12
module.exports=connectDB



