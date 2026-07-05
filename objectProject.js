const room = {
    standard: 40,
    deluxe: 80,
    suite: 150,
    penthouse:300,
}

const guest = {
    name: "John",
    isMember: true,
    memberTier: "gold",   // "bronze", "silver", or "gold"
    nights: 3,
    roomChoice: "deluxe"
};


function valiadatePrice(tier,nights) {
      var total = "";

    if(room.hasOwnProperty(tier)){
        total = room[tier] * nights;
        return total;
    }
    else {
        return "room not found";
    }

}



 function isMember(tier,member) {

    var discount = "";

if(member){

   switch(tier) {
     case "bronze":
        discount = "5% off";
        break;
     case "silver":
        discount = "10% off";
        break;
     case "gold":
        discount = "20% off";
        break;
     default: 
       discount = "0% off";
       break;    
}

}

else {
    discount = "no discount";
}

  return discount;
}

 




function calDiscount(val) {
    var disc = "";
     switch(val) {
       case "5% off":
          disc = totalPrice * 5/100;
          break;
       case "10% off":
          disc = totalPrice * 10/100;
          break; 
        case "20% off":
          disc = totalPrice * 20/100;
          break;
        case "0% off":
          disc = totalPrice * 0/100;
          break;
        default:
          disc = 0;
          break
    }
    return disc;
}  





function finalPrice(val) {
    return totalPrice - realDiscount;
}  


const totalPrice = valiadatePrice(guest["roomChoice"],guest["nights"]);
const discountStatement = isMember(guest["memberTier"],guest["isMember"]);
const realDiscount = calDiscount(discountStatement);
const finalFee = finalPrice();

function display() {
    let guesty = guest["name"];
    let roomy = guest["roomChoice"];
    let nighty = guest["nights"];
    let prices = room[guest["roomChoice"]];
    let base = totalPrice;
    let disco = discountStatement;
    let finy = finalFee;
    
    return  "====== BOOKING SUMMARY ======\n" + 
    "Guest:\t\t\t" + guesty +
    "\nRoom:\t\t\t" + roomy +
    "\nNights:\t\t\t" + nighty +
    "\nPrice/night:\t" + "$" + prices + "\n" +
    "=============================\n" +
    "Base Total:\t" + "$" + base +
    "\nDiscount:\t" + disco + 
    "\nFinal Price:\t" + "$" + finy + "\n" +
    "============================="
    
}
  console.log(display());