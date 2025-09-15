function cleverLily(age, wmPrice, toyPrice) {
    let toyCount = 0;
    let moneyGifted = 0;
    let currentMoney = 0;

    for (let i = 1; i <= age; i++) {
        if (i % 2 === 0) {  // Even birthdays
            currentMoney += 10;  // Money increases by 10 every even year
            moneyGifted += currentMoney; // Adds progressively increasing amounts
        } else {  // Odd birthdays
            toyCount += 1;
        }
    }

 moneyGifted -= Math.floor(age/2 * 1); // her brother taking out 
 let moneySaved = toyCount * toyPrice + moneyGifted;

    if (moneySaved >= wmPrice){
        let moneyLeft = moneySaved - wmPrice;
        console.log(`Yes! ${moneyLeft.toFixed(2)}`);
    } else {
        let moneyNeeded = wmPrice - moneySaved;
        console.log(`No! ${moneyNeeded.toFixed(2)}`);        
    }
}

cleverLily(21, 1570.98, 3);