const  express = require('express')
require('dotenv').config()

const app = express()
const port = process.env.PORT || 7010

app.use(express.json())

app.use(express.static("public"))

app.get('/', (req, res) => res.send('Hello World!'))



app.listen(port, () => console.log(`My app listening on  http://localhost:${port}!`))