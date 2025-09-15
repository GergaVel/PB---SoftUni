function premiere(movie, package, ticketsCount) {

    let price = 0;

    switch (movie) {
        case "John Wick":
            switch (package) {
                case "Drink": price = 12; break;
                case "Popcorn": price = 15; break;
                case "Menu": price = 19; break;
            }
            break;
        case "Star Wars":
            switch (package) {
                case "Drink": price = 18; break;
                case "Popcorn": price = 25; break;
                case "Menu": price = 30; break;
            }

            if (ticketsCount >= 4) {
                price *= 0.70;
            }
            break;
        case "Jumanji":
            switch (package) {
                case "Drink": price = 9; break;
                case "Popcorn": price = 11; break;
                case "Menu": price = 14; break;
            }

            if (ticketsCount === 2) {
                price *= 0.85;
            }
            break;
    }

    let cost = ticketsCount * price;
    console.log(`Your bill is ${cost.toFixed(2)} leva.`);


}

premiere("Jumanji", "Menu", 2);