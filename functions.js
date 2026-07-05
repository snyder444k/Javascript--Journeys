 /* function cat() {
    const mide = "martins";
    console.log(mide);
}

  cat();


  function crate(evt) {
    const serve = ["pepsi"];
     serve.push(evt);
      
     return serve;
  }
  console.log(crate("fanta"));

  
 var cube = "10";
     function cry(hombre) { //wont crash when undefined with typeof.
        if(typeof cube != "undefined") {
            var cam = "mad, ";
            console.log(cam+="you are crazy"+hombre);
        }
    }

    cry(" man!");
      
 
*/

const { json } = require("body-parser");

// global and local scope in functions

var okirika = "shoes";

 function sell(val) {
    var okirika = " shorts";

    return val + okirika;
 }

 console.log(sell("i sell"));

 console.log("i sell " + okirika); 

 //manipulating return

 function give(val) {
    var draft = val + 4;
 }

 console.log(give(7));//undefined

 //assigning returned value.
 var cost = "";
 function give(val) {
    var draft = val + 4;
     return draft;
 }

 cost = give(10);
 console.log(cost);//14


 // next in line challenge.

 function beforeAfter(arr,val) {
    var myArray = arr;
    myArray.push(val);

    return myArray.shift();
 }

 var array = [5,4,3,2,1];

 console.log("before: " + JSON.stringify(array));
 console.log(beforeAfter(array,10));
 console.log("after: " + JSON.stringify(array));


