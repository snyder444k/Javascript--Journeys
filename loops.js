// while loops

var myArray = [];

let i = 1;

while(i<=5) {
   myArray.push(i);
   i++;
}

console.log(myArray);


// for loops
var thisArray = [];

for(let i = 0; i<=10; i+=2) {
     thisArray.push(i);
}

console.log(thisArray);

//Also, decrements

var decArray = [];

for(let i = 10; i>=0; i-=2) {
     decArray.push(i);
}

console.log(decArray);