function carToGo (budget, season) {

    let classCar = ""; 
    let typeCar = "";
    let price = 0;
    
    if(budget <= 100){
        classCar = "Economy class"; 
            if(season === "Summer") {
                typeCar = "Cabrio";
                price = budget * 0.35;
            } else {
                typeCar = "Jeep";
                price = budget * 0.65;
            }
    } else if (budget > 100 && budget <= 500) {
        classCar = "Compact class"; 
            if(season === "Summer") {
                typeCar = "Cabrio";
                price = budget * 0.45;
            } else {
                typeCar = "Jeep";
                price = budget * 0.80;
            }
    } else if (budget > 500){
        classCar = "Luxury class";       
        typeCar = "Jeep";
        price = budget * 0.90;
    }
    
    console.log(classCar);
    console.log(`${typeCar} - ${price.toFixed(2)}`)
}

carToGo(450, "Summer"); 
carToGo(450, "Winter");
carToGo(1010, "Summer"); 
carToGo(99.99, "Summer");
carToGo(1010, "Winter");
carToGo(70.50, "Winter");