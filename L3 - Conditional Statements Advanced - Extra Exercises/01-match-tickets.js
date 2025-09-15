function matchTickets (budget, category, fanCount) {

    let ticketPrice = 0;

        switch(category) {
            case "VIP" :
            ticketPrice =  499.99;
                break;

            case "Normal":
            ticketPrice = 249.99;
                break;
        }
    
        if(fanCount >= 1 && fanCount <= 4) {
            budget *= 0.25; 
        } else if (fanCount >= 5 && fanCount <= 9) {
            budget *= 0.40;
        } else if (fanCount >= 10 && fanCount <= 24) {
            budget *= 0.50;
        } else if (fanCount >= 25 && fanCount <= 49) {
            budget *= 0.60;
        } else {
            budget*= 0.75;
        }

    let totalCost = ticketPrice * fanCount;
   
    if(budget >= totalCost) {
        console.log(`Yes! You have ${(budget - totalCost).toFixed(2)} leva left.`);
    } else {
        let moneyNeeded = totalCost - budget;
        console.log(`Not enough money! You need ${moneyNeeded.toFixed(2)} leva.`);
    }    
}

matchTickets(1000, "Normal", 1);
matchTickets(30000, "VIP", 49);