
const express = require('express')
const Router = express.Router()

const schoolController = require('../controllers/schoolController')

// middile ware require
const AuthMiddileware=require("../middlewares/Middilware")

//  path setting
// schoolController.createSchool data edkn /school path set chythikunu
// corresponting code execution vndi url set chya
// post chyumbo thanne middileware set chyunu validanon check chyan2
Router.post('/School',AuthMiddileware,  schoolController.createSchool)

Router.get("/getad", schoolController.getposts)

Router.put("/upd/:id", schoolController.updateposts)

Router.delete("/dele/:id",schoolController.Deleteposts)

module.exports = Router