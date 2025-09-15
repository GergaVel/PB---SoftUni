//My version
function toyShop(tripPrice, puzzlesCount, dollsCount, teddyBearsCount, minionsCount, trucksCount) {
    
    let toysTotalCount = puzzlesCount + dollsCount + teddyBearsCount + minionsCount + trucksCount;
    let totalSales = puzzlesCount * 2.6 + dollsCount * 3 + teddyBearsCount * 4.10 + minionsCount * 8.20 + trucksCount * 2;
    let discount = 0;

    if (toysTotalCount >= 50) {
        discount = 0.25 * totalSales; // or you don't open a veriable discout but do this: totalSales *= 0.75;
    }
    
    let totalOfSales = totalSales - discount; // if you do what I sait before, you don't need this line
    let rent = totalOfSales * 0.10; // also here you can write: totalSales*= 0.90; Makes everything shorter
    let profit = totalOfSales - rent;
    let endSaldo = (profit - tripPrice).toFixed(2); // also this can be done differently, see next version
    let neededMoney = (tripPrice - profit).toFixed(2);

    if (profit >= tripPrice) {
        console.log(`Yes! ${endSaldo} lv left.`);        
    } else {
        console.log(`Not enough money! ${neededMoney} lv needed.`);        
    }

}

toyShop(40.8, 20, 25, 30, 50, 10);

//Teacher's version
function toyShop(tripPrice, puzzlesCount, dollsCount, teddyBearsCount, minionsCount, trucksCount) {
    
    let toysTotalCount = puzzlesCount + dollsCount + teddyBearsCount + minionsCount + trucksCount;
    let moneyEarned = (puzzlesCount * 2.6) + (dollsCount * 3) + (teddyBearsCount * 4.10) + (minionsCount * 8.20) + (trucksCount * 2);
   

    if (toysTotalCount >= 50) {
        moneyEarned *= 0.75;
    }
    
    moneyEarned *= 0.90
    

    if (moneyEarned >= tripPrice) {
        let moneyLeft = (moneyEarned - tripPrice).toFixed(2);
        console.log(`Yes! ${moneyLeft} lv left.`);        
    } else {
        let moneyNeeded = (tripPrice - moneyEarned).toFixed(2);
        console.log(`Not enough money! ${moneyNeeded} lv needed.`);        
    }

}

toyShop(40.8, 20, 25, 30, 50, 10);



