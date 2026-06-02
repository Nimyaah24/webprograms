
const express = require('express')
const app = express()

const connectDB = require('./config/db')
connectDB()

const exmRoute = require('./routes/exmRoute')

app.use(express.json())
app.use('/user', userRoutes)

const port = 3000

app.listen(port, () => {
    console.log('server running');
}) 