const fs = require('fs')

fs.writeFileSync('./demo.txt', 'This is first line ...\n')

data = fs.readFileSync('./demo.txt', 'utf-8')
console.log(data)
