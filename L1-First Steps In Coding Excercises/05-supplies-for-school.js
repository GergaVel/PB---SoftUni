/*function schoolSupplies(packsOfPens, packsOfMarkers, detergentLiters, discountPercentage) {
    let priceOfPens = packsOfPens * 5.80;
    let priceOfMarkers = packsOfMarkers * 7.20;
    let priceOfDetergentLiters = detergentLiters * 1.20;
    let priceOfEverything = priceOfPens + priceOfMarkers + priceOfDetergentLiters
    let totalDiscount = discountPercentage / 100;
    let neededMoney = priceOfEverything - (priceOfEverything * totalDiscount);
    console.log(neededMoney);
}

schoolSupplies(2,3,4,25); 
schoolSupplies(4,2,5,13);

// Shorter version - My favorite actually!
function schoolSupplies(packsOfPens, packsOfMarkers, detergentLiters, discountPercentage) {
    let totalPrice = (packsOfPens * 5.80) + (packsOfMarkers * 7.20) + (detergentLiters * 1.20);
    let discountedPrice = totalPrice * (1 - discountPercentage / 100);
    console.log(discountedPrice);
}

schoolSupplies(2, 3, 4, 25); */

// Another version
function schoolSupplies(packsOfPens, packsOfMarkers, detergentLiters, discountPercentage) {
    let totalPrice = (packsOfPens * 5.80) + (packsOfMarkers * 7.20) + (detergentLiters * 1.20);
    let discountDecimal = discountPercentage / 100
    let discountedPrice = totalPrice - discountDecimal * totalPrice;
    console.log(discountedPrice);
}

schoolSupplies(2, 3, 4, 25);



