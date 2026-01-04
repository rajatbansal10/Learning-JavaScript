//1. How to output data on terminal?

console.log("Your Name")
console.log(5 + 5)

//2. Single Line and Multiline Comment
//Your Name 
/*
First Line Comment 
Second Line Comment 
*/

//3. Datatypes
console.log(typeof 5)
console.log(typeof "India")
console.log(typeof true)
console.log(typeof -5.6)
console.log(typeof "5")
console.log(typeof '5')
console.log(typeof `Kite`)

//4. Variable Declaration
/*
variable variable_name assignment_operator value
Rules for Variable Name Declaration
-- It should not have whitespaces
-- It should not contain special characters except _ and $.
-- Reserved keywords of Javascript cannot be used in variable name.
-- It cannot start with a numeric digit.
*/
var x = 10
var y = "Venezuela"
var z = false
var x$y_z = "Complex"

//5. var let const
/*
var - Function Scope 
let - Block Scope 
const - Block Scope 

var and let allows values to be altered but const does not allow values to be altered after declaration.
*/

const a = 10
var b = 20
let c = 30

console.log(a + b)

//6. Arithmetic Operators
num1 = 7
num2 = 10
num3 = -6

console.log(num1 + num2)
console.log(num1 - num3)
console.log(num2 / num1)
console.log(num2 * num3)
console.log(num1 % num2)
console.log(++num3)
console.log(--num3)

//7. String Templates
var age = 108
var str1 = "Hello! My age is 7."
var str2 = `My age is ${age} years.`

console.log(str1)
console.log(str2)
console.log(str2.length)

//8. String Methods
var text1 = "Hello"
console.log(text1.charAt(2))
console.log(text1.at(3))
//at method is suuported in all modern web browsers since 2022

console.log(text1[4])

var text2 = "Hello! World"
console.log(text2.toLowerCase())
console.log(text2.toUpperCase())
console.log(text2.slice(3,8))
console.log(text2.substring(3,8))
console.log(text2.replace("Hello", "Krishna"))
