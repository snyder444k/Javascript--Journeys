// boolena with if statement.
/* var isTrue = false;

function isIt() {
   if(isTrue) {
    return "this is really true";
   }

   return "this is so false";
}

console.log(isIt());

//comparison with equal sign 

function isItEqual(val) {
    if(val == 10) {
       return "very equal";
    }

     return "ko equal rara";
}

 console.log(isItEqual("10"));

 //comparison with strictly equal sign 

function isItUnEqual(val) {
    if(val === 10) {
       return "very equal";
    }

     return "ko equal rara";
}

 console.log(isItUnEqual("10"));


 
 //comparison with not equal sign 

 function notEqual (val) {
   if(val != "my car is") {
       return "otito ree";
   }

   return "iro buruku";
 }

 console.log(notEqual("my car"));



 
 
 //comparison with strictly not equal sign 

 function notEqual (val) {
   if(val !== "7") {
       return "otito ree";
   }

   return "iro buruku";
 }

 console.log(notEqual(7));


 //comparison with greater than sign

  function greater(val) {
     if(val > 100) {
       return "more than 100";
     }

     if(val > 110) {
        return "more than 100";
     }
  }

  console.log(greater(120));// "more than 100" // if the first one matches, it won't bother to check the second if statement 

  
 //comparison with less than sign

  function less(val) {
     if(val < 100) {
       return "less than 100";
     }

     if(val < 110) {
        return "less than 100";
     }
  }

  console.log(less(101));


 //comparison with greater than or equal sign

 function greaterOrEqual(val) {
   if(val >= 50) {
         return "50 or greater";
   } 

   return "less than 50";
 }
  console.log(greaterOrEqual(49.99999));

   //comparison with less than or equal sign

 function lessOrEqual(val) {
   if(val <= 50) {
         return "50 or lower";
   } 

   return "greater than 50";
 }
  console.log(lessOrEqual(49.99999));

  //mixture of upper and lower 
  
 function lessAndGreat(val) {
   if(val <= 50) {
         return "50 or lower";
   } if(val >=25){
       return "25 or higher";
   }

   return "niether";
 }
  console.log(lessAndGreat(49.99999));

  //comparison with and logical operator
    //instead for this:
    function andTest(val) {
      if (val >= 25) {
         if(val <= 50) {

         return "between 25 and 50";
         
      } }

      else "niether";

   }
  console.log(andTest(35));    

  //do this:
      function testAnd(val) {
      if (val >= 25 && val <= 50) {
         return "between 25 and 50";
      }

      return "niether";

   }
  console.log(testAnd(20));    


  //comparison with and logical operator
    //instead for this:
    function orTest(val) {
      if (val <= 25) {
         return "good night";  
      }   
      if (val >= 70) {
         return "good night";  
      }

      return "are you just waking up?😒";

   }
  console.log(orTest(20));    

  //do this:
      function testOr(val) {
      if (val <= 25 || val >= 50) {
         return "good morning";
      }
      
      return "don't tell me you didn't do it😫";

   }
  console.log(testOr(55));    


  */

  // Else statement
   // instead for:
  function testingOr(val) {
      if (val <= 25 || val >= 50) {
         return "good morning";
      }
      
      return "don't tell me you didn't do it😫";

   }
  console.log(testingOr(55));    

  //do this for a more structured code and precise execution.
 
  function orTesting(val) {
      if (val <= 25 || val >= 50) {
         return "good morning";
      }
      
      else {
         return "don't tell me you didn't do it😫";
      } 

   }
  console.log(orTesting(49));   

// else if statement
 function elseIf(val) {
   if(val < 10) {
      return "lower than ten";
   }

   else if(val < 5) {
      return "lower than 5";
   } 
 }

  console.log(elseIf(2));

/* order matters / 5 before 10, while using else if statement (smaller to bigger )/ 
   the code aboven will give a different solution from the one below 👇.
*/


 function ifElse(val) {
   if(val < 5) {
      return "lower than five";
   }

   else if(val < 10) {
      return "lower than 10";
   } 
 }

  console.log(ifElse(2));

  // this is the correct approach, once the first statement is fulfilled, it won't check the second / third.

  // chaining if else statements


 

 function charge(val) {
   if (val < 5){
      return "tiny";
   }
    else if (val < 10){
      return "small";
   }

   else if (val < 15){
      return "medium";
   }

   else if (val < 20){
      return "large";
   }

   else {
      return "huge";
   }
 }

 console.log(charge(14));

 function swithcen(val) {
     var answer = ""; 
   switch(val) {
      case 1: 
       answer = "alpha";
       break; 
      
      case 2: 
       answer = "beta";
       break;  
      
      case 3: 
       answer = "gamma";
       break;  

       case 4: 
        answer = "Delta";
        break; 

      default://else
       answer = "whinning";
       break;    
    }

   return answer;
 }

 console.log(swithcen(4));

 

 //multiple cases with same output
 function casen(val) {
     var answer = ""; 
   switch(val) {
      case 1: 
      case 2: 
       answer = "beta"; 
       break;

      case 3: 
      case 4: 
        answer = "Delta";
        break; 

      default://else
       answer = "whinning😒";
       break;    
    }

   return answer;
 }

 console.log(casen(9));

  function compound(val,vali) {
    return val == vali;
  }

  console.log(compound(10,11));

  //returning early patterns from functions 

  function bmi(weight,height) {

if (weight < 10 || height < 1) {
  return undefined;
}

    return weight/(height * height);
  }

  console.log(bmi(30,4));