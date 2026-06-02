

const mongoose =require('mongoose')

const exmschema= new mongoose.Schema({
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
const School = mongoose.model('school',exmschema)

module.exports=School