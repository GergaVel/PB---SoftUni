function easterTrip (destination, reservationDates, nightsCount) {
    price = 0;

    switch(destination){
        case "France" :
            switch(reservationDates){
                case "21-23": price = 30; break;
                case "24-27": price = 35; break;
                case "28-31": price = 40; break;
            }
                     break; 

            case "Italy" :
            switch(reservationDates){
                case "21-23": price = 28; break;
                case "24-27": price = 32; break;
                case "28-31": price = 39; break;
            }
                     break; 

            case "Germany" :
            switch(reservationDates){
                case "21-23": price = 32; break;
                case "24-27": price = 37; break;
                case "28-31": price = 43; break;
            }
                     break;             
    }

    let endPrice = price * nightsCount;

    console.log(`Easter trip to ${destination} : ${endPrice.toFixed(2)} leva.`)

}

easterTrip("Germany", "24-27", 5);
easterTrip("Italy","21-23", 7);