

const mongoose =require('mongoose')

const schoolschema= new mongoose.Schema({
    title:{
        type: String,
        require:true
    },
    description:{
        type: String,
        require:true
    },
    name:{
        type:String,
        require:true
    }
},{timestamps:true})

// db model
// var name School
// collection school db
const School = mongoose.model('school',schoolschema)

module.exports=School