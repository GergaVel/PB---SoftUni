//I directly tried the long version and it worked! yay!! In this version we just add 20% on top

function foodDelivery (chickenMenu, fishMenu, veggieMenu) {
    let delivery = (((chickenMenu * 10.35) + (fishMenu * 12.40) + (veggieMenu * 8.15)) * 1.20) + 2.50;
    console.log(delivery);
}

foodDelivery(2,4,3);
foodDelivery(9,2,6);

// In this version (from Alex) we calculate seperately the 20%. BE CAREFUL WHNE MAKING CHOICES!
function foodDelivery(chickenMenuCount, fishMenuCount, veggieMenuCount) {
    let totalMenuPrice = chickenMenuCount * 10.35 + fishMenuCount * 12.40 + veggieMenuCount * 8.15
    let dessertPrice = totalMenuPrice * 0.20;
    
    let totalPrice = totalMenuPrice + dessertPrice + 2.50;
    console.log(totalPrice);

}

foodDelivery(2,4,3); 



// seond try in the real course - shorter version

function foodDelivery (chickenMenuQty, fishMenuQty, veggieMenuQty) {
let totalCostFood = ((chickenMenuQty * 10.35) + (fishMenuQty * 12.40) + (veggieMenuQty * 8.15)) * 1.2;
let totalCost = totalCostFood + 2.50;
console.log(totalCost);
}

foodDelivery (2,4,3);