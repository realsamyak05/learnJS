// Stack
let x1 = 5;
let x2 = x1;

x2 = 10;


console.log("x2 " + x2);
console.log("x1 " + x1);

// Heap
let s1 = {
    name : "Sam",
    age : 20,
}

let s2 = s1;

s2.age = 21;

console.log(s1.age);
console.log(s2.age);