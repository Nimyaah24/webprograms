
// 31
const express= require('express')

// 32
const Router=express.Router()

// 37
const nimyacontroller=require('../controller/NimyaController')

// 39
Router.post('/createpost' ,nimyacontroller.createpost)

// 43   
Router.get('/getpost',nimyacontroller.getposts)

// 50
Router.put('/updpost/:id',nimyacontroller.updatepost)

// 58
Router.delete('/dltpost/:id',nimyacontroller.Deletepost)

// 33
module.exports=Router 