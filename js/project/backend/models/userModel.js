
const mongoose= require('mongoose')

const userschema = new mongoose. Schema({
    name:{
        type: String,
        require:true
    },
    phnnumber:{
        type:Number,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    }
},{timestamps:true})

// new userin use chyn
const User = mongoose.model('user',userschema)

module.exports=User