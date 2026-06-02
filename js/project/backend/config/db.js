

const mongoose = require('mongoose')
// .env load chyth values process.env kond varm
require('dotenv').config()

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("mongodb connected");    
    }
    catch (error) {
        console.log(error);
    }
}
module.exports=connectDB