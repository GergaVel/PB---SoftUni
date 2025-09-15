function fishingBoat(budget, season, fishersCount) {
    let boatRent = 0;
   
    switch (season) {
        case "Spring":
            boatRent = 3000;
            break;
        case "Summer":
        case "Autumn":
            boatRent = 4200;
            break;
        case "Winter":
            boatRent = 2600;
            break;
    }

    if (fishersCount <= 6) {
        boatRent *= 0.90;
    } else if (fishersCount <= 11) {
        boatRent *= 0.85;
    } else {
        boatRent *= 0.75;
    }

    if (fishersCount % 2 === 0 && season !== "Autumn") {
        boatRent *= 0.95;
    }

    
    if (boatRent <= budget) {
        let moneyLeft = (budget - boatRent).toFixed(2);
        console.log(`Yes! You have ${moneyLeft} leva left.`);
    } else {
        let moneyNeeded = (boatRent - budget).toFixed(2);
        console.log(`Not enough money! You need ${moneyNeeded} leva.`);
    }
}

fishingBoat(3000, "Summer", 11);
fishingBoat(3600, "Autumn", 6);
fishingBoat(2000, "Winter", 13)