 var myStr = "my dad's" + " car";
  console.log(myStr);

  var cars = myStr;
  var vehicles = " it's so cool";
  var construct = cars + " is a Lambo." + vehicles;
      console.log(construct);

  var mate = "my car";
  var me = " is a mercedes";
    mate+=me;
    console.log(mate); 

 var myFav = "tuscany";
 var count = myFav.length;
 var howOldIsYourDaughter = "my daughter is" +" "+ count;
   console.log(howOldIsYourDaughter);

function wordBank(gunCountry,noGunCountry) {

    var dom = "this ain't " + noGunCountry + " nigga" + ", this is " + gunCountry + "!";

    return dom;

}

 console.log(wordBank("brazil","America"));


 var foodStore = ["cheese burger","moyonaise","2"];
  var constr = "i don't like " + foodStore[1] + "😒, i love " + foodStore[0] + ".";
   console.log(constr);


   var wants = [["family","son","wife"],"thailand",[["mine","someday"],"perhaps"]];

   wConstruct = "Don't you like family? " + "a " + wants[0][1] + ", " + wants[0][2] + "? " + "when i have the means, imma take them " + foodStore[2] + " " + wants[1] + " " + wants[2][0][1] + ", " + wants[2][1] + "🤷‍♂️.";
       
   console.log(wConstruct);

var scar = "deadpool";
  scar[0] = "b";
  console.log(scar[0]); //wont work//see ya!.
