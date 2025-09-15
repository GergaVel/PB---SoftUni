/*
result: profit from ales in Eur = 1.94lv, toFixed(2);
parameters: priceKgVeg, priceKgFr, totalQtyVeg, totalQtyFr
1. profitLv = priceKgVeg * totalQtyVeg + priceKgFr * totalQtyFr
2. profitEur = (profitLv * 1.94).toFixed(2);
*/

 
function veggieMarket (pricePerKgVeg, pricePerKgFru, totalQtyVeg, totalQtyFr) {
let profitLv = pricePerKgVeg * totalQtyVeg + pricePerKgFru * totalQtyFr;
let profitEur = (profitLv / 1.94).toFixed(2);

console.log(profitEur);
}

veggieMarket(0.194, 19.4, 10, 10);
veggieMarket(1.5, 2.5, 10, 10);
