function transportPrice(km, input) {
    if (km < 20 && input === "day") {
        let taxiDay = 0.70 + 0.79 * km;
        console.log(taxiDay.toFixed(2));

    } else if (km < 20 && input === "night") {
        let taxiNight = 0.70 + 0.90 * km;
        console.log(taxiNight.toFixed(2));
// The next one, puttinf day and night in () was my mistake!
    } else if (km >= 20 && km < 100 && (input === "day" || input === "night")) {
        let bus = 0.09 * km;
        console.log(bus.toFixed(2));

    } else if (km >= 100 && (input === "day" || input === "night")) {
        let train = 0.06 * km;
        console.log(train.toFixed(2));
    }
}


transportPrice(5, "day");    
transportPrice(7, "night");  
transportPrice(25, "day");  
transportPrice(180, "night");