const nums = [1,2,3,4,5,6]
const total = nums.reduce(function (acc,currval) {
    return acc + currval
} , 0 )
console.log(total);

const mytotal = nums.reduce( (acc,cur) => acc+cur,0)
console.log(mytotal);