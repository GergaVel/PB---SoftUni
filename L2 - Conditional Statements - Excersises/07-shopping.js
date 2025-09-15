function shopping (budget, n, m, p) {
    let nTotalPrice = n * 250;
    let mTotalPrice = (nTotalPrice * 0.35) * m;
    let pTotalPrice = (nTotalPrice * 0.10) * p;
    let totalCost = nTotalPrice + mTotalPrice + pTotalPrice;

    if (n > m) {
        totalCost *= 0.85;
    }

    if(budget >= totalCost) {
        let moneyLeft = (budget - totalCost).toFixed(2);
        console.log(`You have ${moneyLeft} leva left!`);        
    } else {
        let neededMoney = (totalCost - budget).toFixed(2);
        console.log(`Not enough money! You need ${neededMoney} leva more!`);        
    }
}

shopping(900,2,1,3);
shopping(920.45,3,1,1);
