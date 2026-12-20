const accountid = 144553
let accountemail = "avinika@google.com"
var accountpassword = "jabalpur"



//console.log(accountid);
//console.table([accountid,accountemail,accountpassword])

let score = "33"

//console.log(typeof(score));

let numberscore = Number(score);
//console.log(typeof(numberscore));

let value = 3
let negvalue = -value
//console.log(negvalue);
//console.log(typeof negvalue)

//strings

const name = "avinika"
const age = 20
//console.log(`hello my name is ${name} and my age is ${age}`);
//this is called string interpolation.
// case sensitive language.

const game = new String('avinika')
/*console.log(game.charAt(3));
console.log(game.indexOf('k'));

const newstring = game.substring(0,4)
console.log(newstring);

const another = game.slice(2,5)
console.log(another);

console.log(game.trim()) //removes spaces from start and end
*/


//----------------------MATHS---------------------------

/*console.log(Math.abs(-4));
console.log(Math.round(4.7));
console.log(Math.ceil(3.2));
console.log(Math.floor(5.9));
console.log(Math.min(7,9,10,11));
console.log(Math.max(7,8 ,88));
*/
/*const min = 10
const max = 20
console.log(Math.random());
console.log((Math.random() * (max - min + 1)) + min);
*/

//------------DATE--------------------------------
/*t Date = new Date()
console.log(myDate.toString());
console.log(myDate.toLocaleString());
console.log(myDate.toDateString());
*/

let created = new Date(2024,0,4)
let otherway = new Date("2023-11-19")
console.log(created.toString());
console.log(otherway.toString());

let timestamp = Date.now()
console.log(timestamp);
console.log(Math.floor(Date.now()/1000));//to avoid decimals






