function easterBackery (flowerPrice, flowerQty, sugarQty, eggPacksQty, yeastPacks) {
    
    let flowerCost = flowerPrice * flowerQty;
    let sugarCost = sugarQty * (flowerPrice * 0.75);
    let eggsCost = eggPacksQty * (flowerPrice * 1.10);
    let yeastCost = yeastPacks * ((flowerPrice * 0.75) * 0.20);

    totalCost = flowerCost + sugarCost + eggsCost + yeastCost;
    console.log(totalCost.toFixed(2));
    
}

easterBackery(50,10,3.5,6,1)