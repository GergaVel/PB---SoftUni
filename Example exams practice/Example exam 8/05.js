function shop(input) {
    let budget = Number(input[0]);
    let productCount = 0;
    let totalPrice = 0;

    let index = 1;
    let command = input[index];

    while (command !== 'Stop') {
        productCount++;
        index++;
        let price = Number(input[index]);

        if (productCount % 3 === 0) {
            price *= 0.5;
        }

        if (totalPrice + price > budget) {
            let moneyNeeded = (totalPrice + price) - budget;
            console.log("You don't have enough money!");
            console.log(`You need ${moneyNeeded.toFixed(2)} leva!`);
            break;
        }

        totalPrice += price;
        index++;
        command = input[index]; 
       }

       if (command === 'Stop') {
        console.log(`You bought ${productCount} products for ${totalPrice.toFixed(2)} leva.`);
    }
}

shop(["54", "Thermal underwear", "24", "Sunscreen", "45"]);
