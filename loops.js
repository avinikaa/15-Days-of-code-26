//----------FOR OF------------------
const arr = [1,2,3,4]
for (const num of arr) {
    console.log(num);
    
}

//----MAPS-----------
const map = new Map()
map.set('IN',"india",)
map.set('US',"america",)
map.set('FR',"france",)
map.set('IN',"india",)

console.log(map);

for (const [key,value] of map) {
    console.log(key,':-',value);
}

//-----------OBJECT------------
const obj = {
    'game1' : 'nfs',
    'game2' : 'spiderman'
}
/*
for (const [key,value] of obj) {
    console.log(key,':-',value);
}//not iteratable.
*/

//---------FOR IN--------------
for (const key in obj) {
   console.log(`${key} game no for ${obj[key]}`);
}

for (const key in arr) {
   console.log(arr[key]);
}
//NOT FOR MAPS 

//-------------FOR EACH-------

arr.forEach(function (item){
    console.log(item);
})

//second way
function printme(item){
    console.log(item);
}
arr.forEach(printme)

//dilhaara,chaiya chaiya

//object in array
const myarr = [
    {
       name: "avinika" ,
       age : 20
    },
     {
       name: "ishan" ,
       age : 20
    },
     {
       name: "aakarsh" ,
       age : 22
    }
]

myarr.forEach( (item) => {
    console.log(item.name);
}  )