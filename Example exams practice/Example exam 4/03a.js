function movieDestination(budget, destination, season, daysCount) {
    let price = 0;

    switch (destination) {
        case "Dubai":
            switch (season) {
                case "Winter": price = 45000; break;
                case "Summer": price = 40000; break;
            }
            break;
        case "Sofia":
            switch (season) {
                case "Winter": price = 17000; break;
                case "Summer": price = 12500; break;
            }
            break;
        case "London":
            switch (season) {
                case "Winter": price = 24000; break;
                case "Summer": price = 20250; break;
            }
            break;
    }

    let totalCost = daysCount * price;
    if (destination === "Dubai") {
        totalCost *= 0.70;
    } else if (destination === "Sofia") {
        totalCost *= 1.25;
    }

    if (budget >= totalCost) {
        let moneyLeft = budget - totalCost;
        console.log(`The budget for the movie is enough! We have ${moneyLeft.toFixed(2)} leva left!`);
    } else {
        let moneyNeeded = totalCost - budget;
        console.log(`The director needs ${moneyNeeded.toFixed(2)} leva more!`);
    }
}

movieDestination(400000, "Sofia", "Winter", 20); 