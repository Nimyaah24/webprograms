
const express = require('express')
const Router = express.Router()

const exmController = require('../controllers/exmController')

Router.post('/School',AuthMiddileware,  exmController.createSchool)

Router.get("/getad", exmController.getposts)

Router.put("/upd/:id", exmController.updateposts)

Router.delete("/dele/:id",exmController.Deleteposts)

module.exports = Router