function easterTrip (destination, bookingPeriod, nights){
    let price = 0;

    switch (destination){
        case "France":
            switch (bookingPeriod){
                case "21-23": price = 30; break;
                case "24-27": price = 35; break;
                case "28-31": price = 40; break;
            }
                break;

        case "Italy":
            switch (bookingPeriod){
                case "21-23": price = 28; break;
                case "24-27": price = 32; break;
                case "28-31": price = 39; break;
            }
                break;

        case "Germany":
            switch (bookingPeriod){
                case "21-23": price = 32; break;
                case "24-27": price = 37; break;
                case "28-31": price = 43; break;
            }
            break;
    } 
    
    let totalCost = nights * price;
    console.log(`Easter trip to ${destination} : ${totalCost.toFixed(2)} leva.`)
        
}

easterTrip('Germany', '24-27', 5); 
