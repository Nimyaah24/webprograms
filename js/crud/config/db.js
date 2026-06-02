
// require mongoose (6)
const { config } = require('dotenv');
const mongoose = require('mongoose')

// string data avarn dotenv(13)
const dotenv = config()

// set connection (7)
const connectDb = async () => {

    // connecting prt and mongodb url(9)
    try {
        await mongoose.connect(process.env.mongo_url)
        // indeghil
        console.log("mongodb connect");
    }
    catch (err) {
        // illeghil
        console.log("mongodb  not connected");
    }
}

// export(10)
module.exports = connectDb