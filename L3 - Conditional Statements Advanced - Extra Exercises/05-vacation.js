function vacation(budget, season) {

    let typeOfAccom = "";
    let location = "";
    let price = 0;

    if (budget <= 1000) {
        typeOfAccom = "Camp";
        if (season === "Summer") {
            location = "Alaska";
            price = budget * 0.65;
        } else {
            location = "Morocco";
            price = budget * 0.45;
        }
    } else if (budget > 1000 && budget <= 3000) {
        typeOfAccom = "Hut";
        if (season === "Summer") {
            location = "Alaska";
            price = budget * 0.80;
        } else {
            location = "Morocco";
            price = budget * 0.60;
        }
    } else if (budget > 3000) {
        typeOfAccom = "Hotel";
        price = budget * 0.90;
        if (season === "Summer") {
            location = "Alaska";
        } else {
            location = "Morocco";
        }
    }


    console.log(`${location} - ${typeOfAccom} - ${price.toFixed(2)}`);

}

vacation(800, "Summer");
vacation(799.50, "Winter");
vacation(3460, "Summer"); 

