// creating a js object and getting values from properties
 var create = {
   name:"nugan",
   colour: "blue",
   age: 18,
   level: 100
 };

 console.log(create["age"]);
 console.log(create.colour);

 // updating properties
   var sharp = {
      school: "funaab",
      job: "developer",
      car: "ferrari", 
   }

  sharp.school = "Lasu";

  console.log(sharp.school);

  /// adding a property to an object
  sharp.favoutite = "jollof rice";
  console.log(sharp.favoutite);

  //deleting a property from an object
  delete sharp.school;
  console.log(sharp["school"]);

  // using objects as lookups

  function lookHere(val) {
    var result = "";

  var lookup = {
    "A":"alabama",
    "B": "baseball",
    "C": "charisma",
    "goat":"cr7"
};
 
  result = lookup[val];

  return result;
}

 console.log(lookHere("A"));

 // checking for the availability of a property in an object
  var lookTo = {
    "a":"alabama",
    "b": "baseball",
    "c": "charisma",
    "goat":"CR7"
};
  function checkProp(prop) {
     if(lookTo.hasOwnProperty(prop)) {
        return lookTo[prop];
     }
      else{
        return "not found";
      }
  }

  console.log(checkProp("g"));

  /// nested objects 

  var myGarage = {
    "car": {
      "inside":{
        "back seat": "plug",
        "front seat": "AC"
      },
      "outside": {
        "boot": "fan",
        "under": "exhaust"
      }

    }
  }

  var backSeatContent = myGarage.car.inside["back seat"];
   console.log(backSeatContent);

   //arrays nested in objects
   
    var myTree =[
      {
       type: "tree",
       list: [
        "obeche",
        "mahogamy",
        "iroko"
       ]
      },

      {
      type:"cars",
      list: [
        "lamborghini",
        "porsche",
        "radical"
      ]
      }
    ];

    var secondCar = myTree[1].list[1];
    console.log(secondCar);

    