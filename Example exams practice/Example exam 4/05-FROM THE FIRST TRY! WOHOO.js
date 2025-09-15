function series (input){

    let budget = Number(input[0]);
    let seriesCount = Number(input[1]);
    let totalPrice = 0;

    for(let i = 2; i < seriesCount * 2 + 2; i +=2){
        let name = input[i];
        let price = Number(input[i+1]);

        if(name === "Thrones"){
            price *= 0.50;
        } else if (name === "Lucifer"){
            price *= 0.60;
        } else if (name === "Protector"){
            price *= 0.70;
        } else if (name === "TotalDrama"){
            price *= 0.80;
        } else if (name === "Area"){
            price *= 0.90;
        }

        totalPrice += price;
    }

    if (budget >= totalPrice){
        let moneyLeft = budget - totalPrice
        console.log(`You bought all the series and left with ${moneyLeft.toFixed(2)} lv.`);
    } else if (totalPrice > budget){
        let moneyNeeded = totalPrice - budget;
        console.log(`You need ${moneyNeeded.toFixed(2)} lv. more to buy the series!`);
    }       

}

series(["25", "6", "Teen Wolf", "8", "Protector", "5", "TotalDrama", "5", "Area", "4", "Thrones", "5", "Lucifer", "9"])