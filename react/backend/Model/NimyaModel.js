
// 16
const mongoose = require('mongoose')

// 18
const modelschema = new mongoose.Schema({

    //19
    name: {
        type:String,
        require:true
    },
    address: {
        type:String,
        require:true
    },
    number: {
        type:Number,
        require:true
    }

    // 20
}, { timestamps: true })

// 21
const Data = mongoose.model('data', modelschema)

// 17
module.exports = Data