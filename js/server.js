// http req
const http=require('http')

// to create server
const server= http.createServer((req,res)=>{
    res.end("from server")
})