const express = require('express')
require('dotenv').config()
const colors = require('colors')

const app = express()
const port = process.env.PORT

app.get('/', (req, res)=>{
    res.status(200).send("My first server running successfully ")
})
app.get('/about',(req,res)=>{
    res.status(200).send("This is about us page")
})
app.get('/contact-us',(req,res)=>{
    res.status(200).send("This is contact us Page")
})

app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`.bgWhite.red)
})
