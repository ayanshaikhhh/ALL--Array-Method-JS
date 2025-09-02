// ------------------------------------FILL()---------------------------------------------
/*
let a =[1,2,3,4,5,6,7,8,9];

result = a.fill(100,0,4);

console.log(result);
*/









// ------------------------------------INCLUDES()---------------------------------------------
/*
let a = [1,"Apple",3,4,5,6,7,8,9];
console.log(a.includes("Apple"));  // true
*/

/*
let allowedUsers = ["sahil","ameer","hussain"];

if(allowedUsers.includes("sahil")) {
    console.log("successfull");
} else {
    console.log("failed");
}
*/










// ------------------------------------JOIN()---------------------------------------------
/*
⚡ Key Points:
Output string hota hai (array nahi).
Agar separator na do to default , hota hai.
Useful hota hai array ko string me convert karne ke liye.
*/


// let arr = [1,2,3,4,5,6,7,8,9];
// console.log(arr)
// console.log(arr.join());
// console.log(arr.join(",,"));
// console.log(arr.join(""));













// ------------------------------------REVERSE()---------------------------------------------
/*
let arr = [1,2,3,4,5,6,7,8,9];
console.log(arr.reverse());
*/








// ------------------------------------PUSH()---------------------------------------------
/*
✅ Key Points:
push() end me element add karta hai.
Return me new length deta hai.
Original array modify hota hai.


/*
let arr = [1,2,3,4,5];
arr.push(4,"akib");
console.log(arr);
*/







// ------------------------------------POP()---------------------------------------------
// pop() method array ke last element ko remove karta hai.
/*
✅ Key Points:
pop() last element remove karta hai.
Removed element return hota hai.
Agar array empty ho, to undefined return hota hai.
Original array modify hota hai.
*/


/*
let arr = [1,2,3,4,5];
arr.pop();
console.log(arr)
*/








// ------------------------------------UNSHIFT()---------------------------------------------
// unshift() method array ke starting (beginning) me ek ya ek se zyada elements add karta hai.
/*
✅ Key Points:
unshift() starting me elements add karta hai.
Return value = new length.
Original array modify hota hai.
*/


/*
let arr = [1,2,3,4,5];
arr.unshift(78,98,45);
console.log(arr);
*/










// ------------------------------------SHIFT()---------------------------------------------
// shift() method array ke first (starting) element ko remove karta hai.

/*
✅ Key Points:
shift() array ke first element ko remove karta hai.
Return value = removed element.
Agar array empty ho to undefined return karta hai.
Original array modify hota hai.
*/


/*
let arr = [1,2,3,4,5,6];
arr.shift();
console.log(arr)
*/










// -----------------------------------indexOf()---------------------------------------------
/*
✅ Key Points:
Agar element milta hai → uska index return hota hai.
Agar nahi milta → -1 return hota hai.
Case-sensitive hai ("Apple" ≠ "apple").
NaN ko detect nahi kar pata.
*/

/*
let arr = [1,2,3,4,5];
x = arr.indexOf(6);
console.log(x)
*/



// let a = [1,2,3,4,5,65,5,4,6,1,65];


// let a = ["sahil","ameer","sehjad","farhan"]

// console.log(a.indexOf("farhan"));

















// -----------------------------------------------lastIndexOf()---------------------------------------------








