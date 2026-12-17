const http = require('http')
// import http from 'http'

const server = http.createServer((req,res)=>{
    res.end("WELCOME TO MY FIRST SERVER")
})


server.listen(7001,()=>{
    console.log("Server running on http://localhost:7001")
})

// http://localhost:7001