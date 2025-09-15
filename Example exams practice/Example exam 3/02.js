function easterGuests (guestsCount, budget){

    let neededBreads = Math.ceil(guestsCount / 3);
    let neededEggs = guestsCount * 2; 
    let breadCost = 4 * neededBreads;
    let eggsCost = 0.45 * neededEggs;
    let totalCost = eggsCost + breadCost;

    if (totalCost > budget) {
        let neededMoney = totalCost - budget;
        console.log(`Lyubo doesn't have enough money.`);
        console.log(`He needs ${neededMoney.toFixed(2)} lv. more.`);        
    } else { 
        let moenyLeft = budget - totalCost;
        console.log(`Lyubo bought ${neededBreads} Easter bread and ${neededEggs} eggs.`);
        console.log(`He has ${moenyLeft.toFixed(2)} lv. left.`);         
    }

}

easterGuests(10,35);