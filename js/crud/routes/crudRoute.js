
const express = require('express')
const Router = express.Router()

const crudController = require('../controller/crudController')


Router.post('/create', crudController.createCrud)



module.exports = Router