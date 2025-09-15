// pocketMoney - per day (* 5) / profit per day (*5)/ totalCosts (all 5 days)
// let's: savedMoney, neededMoney;
function solve (pocketMoney, profitPerDay, totalCosts, presentPrice){

    let savedMoney = (pocketMoney * 5) + (profitPerDay * 5) - totalCosts;

    if (savedMoney >= presentPrice){
        console.log(`Profit: ${savedMoney.toFixed(2)} BGN, the gift has been purchased.`);        
    } else {
        let neededMoney = presentPrice - savedMoney;
        console.log(`Insufficient money: ${neededMoney.toFixed(2)} BGN.`);        
    }

}

solve(2.10,
17.50,
20.20,
148.50);