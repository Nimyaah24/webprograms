


const mongoose =require('mongoose')

// setting demo schema
const schoolschema= new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    description:{
        type: String,
        required:true
    },
    name:{
        type:String,
        required:true
    }
},{timestamps:true})

// db model
// var name School
// collection school db
const Crud = mongoose.model('crud',schoolschema)

module.exports=Crud