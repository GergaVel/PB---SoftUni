function easterParty(guestCount, guestCouvert, budget) {

    if (guestCount >= 10 && guestCount <= 15) {
        guestCouvert *= 0.85;
    } else if (guestCount > 15 && guestCount <= 20) {
        guestCouvert *= 0.80;
    } else if (guestCount > 20) {
        guestCouvert *= 0.75
    }

        let cake = budget * 0.10;

        totalCost = (guestCount * guestCouvert) + cake;

        if (budget >= totalCost) {
            let monyeLeft = budget - totalCost;
            console.log(`It is party time! ${monyeLeft.toFixed(2)} leva left.`);
        } else {
            let moneyNeeded = totalCost - budget;
            console.log(`No party! ${moneyNeeded.toFixed(2)} leva needed.`);

        }

    }


easterParty(18, 30, 450);

