function easterLunch (easterBreadCount, eggPacks, cookiesQty){

    let totalPricebread = easterBreadCount * 3.20;
    let totalEggsPrice = eggPacks * 4.35;
    let eggsCount = 12 * eggPacks;
    let totalCostPaint = 0.15 * eggsCount;
    let cookiesPrice = cookiesQty * 5.40;

    let totalCostLunch = totalCostPaint + totalEggsPrice + totalPricebread + cookiesPrice;

    console.log(totalCostLunch.toFixed(2));
    

}

easterLunch(3,2,3);