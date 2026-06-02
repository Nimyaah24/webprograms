
const express=require('express')
// 
const app=express()

const connectDB=require('./config/db')
connectDB()

const schoolRoutes=require('./routes/schoolRoute')

const userRoutes=require('./routes/userRoute')

 const cors = require('cors')

// morgon cmd error kanikan
// const morgan = require ('morgon')

// app.use(morgan('dev'))
app.use(cors(
    
))
app.use(express.json())
app.use('/',schoolRoutes)
app.use('/user',userRoutes)

const port = 3000

// app use chyunnath expressil ulla ellam varila so athine appn paranja variablilki kodth
app.listen(port,()=>{
    console.log('server running');   
}) 