function hotelRoom(month, nightsCount) {
    let studio = 0;
    let aprt = 0;

    switch (month) {
        case "May":
        case "October":
            studio = 50;
            aprt = 65;
            break;

        case "June":
        case "September":
            studio = 75.20;
            aprt = 68.70;
            break;

        case "July":
        case "August":
            studio = 76;
            aprt = 77;
            break;
    }

    // Apply discounts for the studio
    if ((nightsCount > 14) && (month === "May" || month === "October")) {
        studio *= 0.70; // 30% discount
    } else if ((nightsCount > 7) && (month === "May" || month === "October")) {
        studio *= 0.95; // 5% discount
    }

    if ((nightsCount > 14) && (month === "June" || month === "September")) {
        studio *= 0.80; // 20% discount
    }

    // Apply discount for the apartment if nights > 14
    if (nightsCount > 14) {
        aprt *= 0.90; // 10% discount
    }

    let totalCostAprt = nightsCount * aprt;
    let totalCostStudio = nightsCount * studio;

    console.log(`Apartment: ${totalCostAprt.toFixed(2)} lv.`);
    console.log(`Studio: ${totalCostStudio.toFixed(2)} lv.`);
}


hotelRoom("May", 15); // Should apply 30% discount for the studio
hotelRoom("June", 14); // Should apply no discounts
hotelRoom("August", 20); // Should apply only apartment discount