function flowerShop (magnolias, zuymbuyls, roses, cactuses, priceOfPresent) {
    let profit = (magnolias * 3.25) + (zuymbuyls * 4) + (roses * 3.50) + (cactuses * 8);
    let finalProfit = profit * 0.95; 

    if(finalProfit >= priceOfPresent) {
        let moneyLeft = finalProfit - priceOfPresent;
        console.log(`She is left with ${Math.floor(moneyLeft)} leva.`);        
    } else {
        let moneyNeeded = priceOfPresent - finalProfit
        console.log(`She will have to borrow ${Math.ceil(moneyNeeded)} leva.`);
        
    }

}

flowerShop(2, 3, 5, 1, 50);
flowerShop(15, 7, 5, 10, 100);