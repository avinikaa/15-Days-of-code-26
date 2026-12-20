//-------FILTER-------------------
const nums = [1,2,3,4,5,6,7,8]

const newnums = nums.filter( (num) => num > 4)
console.log(newnums);


//older way
nums.forEach( (num) =>{
    if(num > 4) console.log(num)
})


//--------------MAPS----------------
const mapnums = nums.map( (num) => num + 10)
console.log(mapnums);

const newn = nums.map( (num) => num + 10).map( (num) => num + 1)
console.log(newn);