//------------------ARRAYS------------------
const  myarr = [0,1,2, true,'avinika']
/*console.log(myarr[0]);


myarr.push(12)
console.log(myarr);


myarr.pop()
console.log(myarr);

console.log(myarr.includes(9));
console.log(myarr.indexOf(2));

//slice and splice(notes)
*/

const arr2 = [5,6,7]
//arr.push(arr2)
//nsole.log(myarr); //array in array

 myarr.concat(arr2);
console.log(myarr);//this dosnt work we have to make another array to store the concated array.

const newarr = myarr.concat(arr2)
console.log(newarr);

const flateddarray = myarr.flat(Infinity)//this flattens array in array.

console.log(Array.from("avinika"));//converts into array.
console.log(Array.from({name:"avinika"}));//gives empty array.