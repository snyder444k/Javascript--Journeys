const cart = [0,2,2,1];

const product = ["mouse","tripod","phone-case","pen"];
const price =   [1.2, 1.1, 1.3, 1.2];


const pr1 = product[cart[0]];
const pr2 = product[cart[1]];
const pr3 = product[cart[2]];
const pr4 = product[cart[3]];

const pri1 = price[cart[0]];
const pri2 = price[cart[1]];
const pri3 = price[cart[2]];
const pri4 = price[cart[3]];


 function display() {
     let show = pr1 + "\t\t\t\t" + "$" + pri1 + "\n" + pr2 + "\t\t\t" + "$" + pri2 +
     "\n" + pr3 + "\t\t\t" + "$" + pri3 + "\n" + pr4 + "\t\t\t\t" + "$" + pri4; 

     return show;
 }


   function calPrice () {
     let total = pri1 + pri2 + pri3 + pri4;

     return "Original-price:\t\t" + "$" + Math.floor(total) + ".00";
   }



  const tot = Math.floor(pri1 + pri2 + pri3 + pri4);
   function discountPrice() { 
      let discount = "";
        if(tot >= 5) {
      discount = Math.floor(tot - 20/100 * tot) + ".00";

      return "discount:\t\t\t 20% off\n" + "Total-price:\t\t" + "$" + discount;
    ;
        } 
        
        else if(tot < 5) {
            discount = "none";

            return "discount:\t\t\t none\n" + 
             "Total-price:\t\t" + "$" + tot + ".00";
        }
   }
   
   
   const displayer = display();
   const original = calPrice();
   const discounter = discountPrice();

   function reciept() {
      return "\r--------Reciept--------\n" +
             displayer + "\r" + 
             "-----------------------\n" + 
             original + "\n" + 
             discounter + "\n" +
             "-----------------------";
   }

   console.log(reciept());