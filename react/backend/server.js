
// (1)
const express = require('express')

// (2)
const app =express()

// (3)
const port=6000

// (4)
app.listen(port,()=>{
    console.log("server running"); 
})

// 10
// const port = process.env.port

// 13
const connectDB=require('./config/db')

// 14
connectDB()

// 36
app.use(express.json())

// 34
const NimyaRoute=require('./routes/NimyaRoute')

// 35
app.use('/data',NimyaRoute)

