const express= require('express')

const Router=express.Router()

const userController=require('../controllers/userController')


// path
Router.post('/userreg',userController.registeruser)

Router.post('/login',userController.login)

module.exports=Router