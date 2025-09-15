// my answer gave me first 80% on judge because I started with the negative statement first as it was in the task, but apperently it has to be the other way round. So my fisrt solution was also correct!

function filmMaking(filmBudget, extras, clothingCost) {
     
    if (extras > 150) {
        clothingCost *= 0.9;
    }
 
    let costs = (filmBudget * 0.10) + (extras * clothingCost);
    
    if (filmBudget >= costs) {
        let moneyLeft = filmBudget - costs;
        console.log(`Action!`);
        console.log(`Wingard starts filming with ${moneyLeft.toFixed(2)} leva left.`);
    } else {
        let moneyNeeded = costs - filmBudget;
        console.log(`Not enough money!`);
        console.log(`Wingard needs ${moneyNeeded.toFixed(2)} leva more.`);
    }
}

filmMaking(20000, 120, 55.5);
filmMaking(15437.62, 186, 57.99);


function godzillaVsKong(budget, actorCount, outfitPerActor) {
    let decorPrice = 0.1 * budget;
    let totalOutfitPrice = actorCount * outfitPerActor;

    if(actorCount > 150) {
        totalOutfitPrice *= 0.9;
    }

    let totalPrice = decorPrice + totalOutfitPrice;

    if (budget >= totalPrice) {
        let moneyLeft = budget - totalPrice;
        console.log("Action!");
        console.log(`Wingard starts filming with ${moneyLeft.toFixed(2)} leva left.`);
    } else {
        let moneyNeeded = totalPrice - budget;
        console.log("Not enough money!");
        console.log(`Wingard needs ${moneyNeeded.toFixed(2)} leva more.`);   
    }
}