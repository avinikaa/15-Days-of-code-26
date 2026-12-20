//-----------REST AND SPREAD-------------
function calculateprice(...num1) {
    return num1;
}
console.log(calculateprice(100,200,400));

const user = {
    username : "avinika",
    price : 999,
    welcometxt: function() {
        console.log(`${this.username},  welcome to website`);
        console.log(this); //tells current context
    }
}
console.log(this); // this gives empty object.
user.welcometxt();
user.username = "ram";
user.welcometxt();

/*ction chai() {
    console.log(this);
}

chai();//gives a lot of values
//this inside objects gives undefined.

*/
const chai = () => {
    let username = "avinika"
    console.log(this);//giives empty
}
chai();


//implicit way:
const addtwo = (num1,num2) => (num1 + num2) //no need to write return everytime.

console.log(addtwo(5,7));

//--------IIFE(IMMEDIATELT INVOKED FUNC EXP)------
(function coffee() {
    console.log('DB CONNECTED');
}) ();
//second parenthesis for execution.
//used to remove/avoid pollution from globle scope.
//semicolon is imp too.

( (name) => {
    console.log(`DB CONN ${name}`);
} ) ('avinika'); //parameterized unnamed arrow iife