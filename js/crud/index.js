
const express=require('express')
// 
const app=express()

const connectDB=require('./config/db')
connectDB()

const crudRoute=require('./routes/crudRoute')


app.use(express.json())
app.use('/',crudRoute)


const port = 8000

app.listen(port,()=>{
    console.log('server running');   
}) 