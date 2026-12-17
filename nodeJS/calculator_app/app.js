const math = require('./math')

number1 = 10 
number2 = 20

resultOfAdd = math.addition(number1,number2)
console.log("Addition : ",resultOfAdd)

resultOfSub = math.subtraction(number1,number2)
console.log("Subtraction : ",resultOfSub)

resultOfMul = math.multiplication(number1,number2)
console.log("Multiplication : ",resultOfMul)

resultOfDiv = math.division(number1,number2)
console.log("Division : ",resultOfDiv)

// os built in module info 
const os = require('os')

console.log(os.totalmem())
console.log(os.platform())
console.log(os.homedir())
console.log(os.hostname())

const path = require('path')

console.log(path.basename('./app.js'))
console.log(path.dirname(__dirname))