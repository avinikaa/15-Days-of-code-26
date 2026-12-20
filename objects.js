//-----------LITERALS--------------------
const jsuser = {
    name : "avinika",
    age : 20,
    lastlogin : ["mon","tues"]
}
console.log(jsuser.name)
console.log(jsuser["age"])//second way to extract

//because if data type is symbol or in "" only square notation is useful.

//------symbols-------
const mysym = Symbol("key1")
//inside object
//[myysym] : "jobhi"

jsuser.age = 15 //to manipulate values
//Object.freeze(jsuser)// to lock values and function cannot be created after this .

//-------functions in objects---------

jsuser.greetings = function(){
    console.log("hello");
}

console.log(jsuser.greetings());//output has undefined after hello.

const regular = {
    email : "avinikakhare12@gmail.com",
    fullname : {
        username: {
            first : "avinika",
            second : "khare"
        }
    }
}
console.log(regular.fullname.username.second);

//when trying to combine objects, same problem that of arrays like one comes inside another.

const obj1 = {1:"a" , 2:"b"}
const obj2= {3:"c", 4:"d"}

const obj3 = Object.assign(obj1,obj2)
console.log(obj3);

console.log(Object.keys(jsuser));
console.log(Object.values(jsuser));
console.log(Object.entries(jsuser));//makes arrays while output.

//-----------de structure objects---------
const {age} = jsuser
console.log(age); //to shorten syntax

const{age:a} = jsuser;
console.log(a); //to shorten further







