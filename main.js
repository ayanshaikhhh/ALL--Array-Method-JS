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
/*
✅ Key Points:
lastIndexOf() last occurrence ka index return karta hai.
Agar nahi mila to -1 deta hai.
Search pichhe se hoti hai.
Case-sensitive hai ("Apple" ≠ "apple").
*/

/*
let arr = ["aman","rehan","faizan","farhan","kajuu"];
console.log(arr.lastIndexOf("aman"));
console.log(arr.lastIndexOf("aman"));
console.log(arr.lastIndexOf("kajuu"));
console.log(arr.lastIndexOf("faizan"));
*/










// -----------------------------------------------every()---------------------------------------------
/*
📌 every() kya karta hai?
every() array ke har ek element par test (condition) chalata hai.
👉 Agar saare elements condition pass karte hain → true return karta hai.
👉 Agar ek bhi element fail kare → false return karta hai.
*/



/*
Parameters:
callback → Function jo har element pe chalega.
element → current element
index (optional) → current element ka index
array (optional) → pura array
thisArg (optional) → callback ke andar this ke liye value.
*/






/*
let x = [1,2,3,4,5,6,7,8];
let result = x.every(num => num > 0);
console.log(result);
*/



/*
let num = [2,4,6,8];
let result = num.every(number=> number % 2 === 0);
console.log(result);
*/


/*
let names = ["macbook","facebook","sahil","amazon"];
let res = names.every(num=> names.length >= 4);
console.log(res);
*/
















// -----------------------------------------------some()---------------------------------------------
/*
📌 some() kya karta hai?
some() array ke har element par test (condition) lagata hai.
👉 Agar kam se kam ek element condition pass kar jata hai → true return karega.
👉 Agar saare elements fail ho jaye → false return karega.
*/

/*
Parameters:
callback → Function jo har element pe chalega.
element → current element
index (optional) → current element ka index
array (optional) → pura array
thisArg (optional) → callback ke andar this ke liye value.
*/

/*
let number = [1,2,3,4,5,6];

// let res = number.some(num=> num > 5);  // true
let res = number.some(num=> num > 15); // faise
console.log(res);
*/












// -----------------------------------------------find()---------------------------------------------
/*
📌 find() kya karta hai?
find() array ke first element ko return karta hai jo condition pass kare.
👉 Agar koi bhi element condition satisfy nahi kare → undefined return hota hai.
*/




/*
✅ Key Points:
find() → pehla matching element return karta hai.
Agar kuch nahi mila to undefined.
Sirf first match deta hai, baaki ignore ho jate hain.
Mostly objects search karne ke liye useful hai.
*/



/*
Parameters:
callback → Function jo har element pe chalega.
element → current element
index (optional) → current element ka index
array (optional) → pura array
thisArg (optional) → callback ke andar this ke liye value.
*/

/*
let number = [1,8,5,7,9,10,5,8];

let res = number.find(num=> num > 8);

console.log(res);
*/













// -----------------------------------------------findIndex()---------------------------------------------
/*
📌 findIndex() kya karta hai?

findIndex() array ke andar se pehle element ka index return karta hai jo condition pass kare.
👉 Agar koi bhi element condition satisfy nahi kare → -1 return hota hai.
*/



/*
Parameters:
callback → Function jo har element pe chalega.
element → current element
index (optional) → current element ka index
array (optional) → pura array
thisArg (optional) → callback ke andar this ke liye value.
*/




/*
let arr = [1,2,3,4,5,6];
let res = arr.findIndex(num => num > 5);
console.log(res);   // index number 5
*/








// -----------------------------------------------Array.from()---------------------------------------------
/*
let x = "ayan";
let res = Array.from(x);
console.log(res);
*/



/*
let mySet = new Set([1,2,3,4]);
let res = Array.from(mySet);
console.log(res);
*/



/*
let y = [1,2,3,4];
let res = Array.from(y);
console.log(res);
*/



/*
let number = [1,2,3,4];
let res = Array.from(number, num=> num*num);
console.log(res);
*/




/*
function demo() {
    let number = Array.from(arguments);
    console.log(number);
};
demo(10,20,"mac");
*/





















// -----------------------------------------------Array.isArray()---------------------------------------------

/*
📌 Array.isArray() kya karta hai?
Ye method check karta hai ki given value ek array hai ya nahi.
👉 Agar value array hai → true return karega.
👉 Agar array nahi hai → false return karega.




Parameter:
value → wo value jisko check karna hai.
Return:
true → agar wo ek array hai.
false → agar wo array nahi hai.




✅ Key Points:
Array.isArray() → sirf ye batata hai ki value array hai ya nahi.
Saare primitive types (string, number, boolean, null, undefined) ke liye hamesha false.
Ye check karne ka safest tarika hai, kyunki typeof [] → "object" aata hai (jo confusing hota hai).
*/




// let x = "hello";

/*
let y = [1,2,3];
console.log(Array.isArray(y));  // true
*/




















// -----------------------------------------------flat()---------------------------------------------

/*
📌 flat() kya karta hai?

flat() method ek nested array (array ke andar array) ko flatten (simplify) karke ek single array bana deta hai.

👉 By default ek hi level flatten karta hai.
👉 Lekin tu depth specify karke kitne level tak flatten karna hai wo decide kar sakta hai.





✅ Key Points:

flat() nested arrays ko simplify karta hai.

Default depth = 1.

Infinity use karke jitna bhi deep ho sab flatten ho jayega.

Empty slots bhi remove ho jate hain.
*/















/*
let arr = [1,2, [3,4] ];
let res = arr.flat();
console.log(res);
*/



let arr = [1,2, [3,4,5, [6,7]]];

// let res = arr.flat();
let res = arr.flat(Infinity);

console.log(res);







































