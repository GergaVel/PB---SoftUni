function truckDriver (season, kmPerMonth) {

    let gagePerKm = 0;

    switch(season) {
        case "Spring":
        case "Autumn": 
            if(kmPerMonth <= 5000) {
                gagePerKm = 0.75;

            } else if(kmPerMonth > 5000 && kmPerMonth <= 10000) {
                gagePerKm = 0.95;

            } else if(kmPerMonth > 10000 && kmPerMonth <= 20000){
                gagePerKm = 1.45;
            }
                break;

        case "Summer": 
            if(kmPerMonth <= 5000) {
                gagePerKm = 0.90;

            } else if(kmPerMonth > 5000 && kmPerMonth <= 10000) {
                gagePerKm = 1.10;

            } else if(kmPerMonth > 10000 && kmPerMonth <= 20000){
                gagePerKm = 1.45;
            }
                break;

        case "Winter":
            if(kmPerMonth <= 5000) {
                gagePerKm = 1.05;

            } else if(kmPerMonth > 5000 && kmPerMonth <= 10000) {
                gagePerKm = 1.25;

            } else if(kmPerMonth > 10000 && kmPerMonth <= 20000){
                gagePerKm = 1.45;
            }
                break;                        
    }

    let totalSalary = (gagePerKm * kmPerMonth * 4) * 0.90;
    console.log(totalSalary.toFixed(2));
    
}

truckDriver("Summer", 3455);
truckDriver("Winter", 4350);
truckDriver("Spring", 1600);