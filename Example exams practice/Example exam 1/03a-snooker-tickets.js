function snookerTickets(gameStage, ticketType, ticketsCount, withPic) {
    let price = 0;

    // Determine price per ticket
    switch (gameStage) {
        case "Quarter final":
            switch (ticketType) {
                case "Standard": price = 55.50; break;
                case "Premium":  price = 105.20; break;
                case "VIP":      price = 118.90; break;
            }
            break;

        case "Semi final":
            switch (ticketType) {
                case "Standard": price = 75.88; break;
                case "Premium":  price = 125.22; break;
                case "VIP":      price = 300.40; break;
            }
            break;

        case "Final":
            switch (ticketType) {
                case "Standard": price = 110.10; break;
                case "Premium":  price = 160.66; break;
                case "VIP":      price = 400.00; break;
            }
            break;
    }

    // Calculate ticket cost only
    let totalPrice = ticketsCount * price;

    // Apply discount logic
    if (totalPrice > 4000) {
        totalPrice *= 0.75;
        // Picture is free — don't add 40 even if "Y"
    } else {
        if (totalPrice > 2500) {
            totalPrice *= 0.90;
        }

        // Add picture cost only if selected
        if (withPic === "Y") {
            totalPrice += ticketsCount * 40;
        }
    }

    console.log(totalPrice.toFixed(2));
}


snookerTickets("Semi final", "VIP", 9, "Y");