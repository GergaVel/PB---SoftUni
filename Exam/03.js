function santaHoliday(days, type, feedback) {
    let price = 0;
    let nights = days - 1;

    switch (type) {
        case "room for one person":
            price = 18;
            break;

        case "apartment":
            price = 25;
            break;

        case "president apartment":
            price = 35;
            break;
    }

    if (type === "apartment" && nights > 15) {
        price *= 0.50;
    } else if (type === "apartment" && nights >= 10 && nights <= 15) {
        price *= 0.65;
    } else if (type === "apartment" && nights < 10) {
        price *= 0.70;
    }

    if (type === "president apartment" && nights > 15) {
        price *= 0.80;
    } else if (type === "president apartment" && nights >= 10 && nights <= 15) {
        price *= 0.85;
    } else if (type === "president apartment" && nights < 10) {
        price *= 0.90;
    }

    if (feedback === "positive") {
        price *= 1.25;
    } else {
        price *= 0.90;
    }


    let totalCost = nights * price;
    console.log(totalCost.toFixed(2));

}

santaHoliday(14, "apartment", "positive"); 
santaHoliday(30, "president apartment", "negative");