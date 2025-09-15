function pets(daysAway, foodAvailable, dogFoodPerDayKg, catFoodPerDayKg, turtleFoodPerDayGr) {
    let turtleFoodPerDayKg = turtleFoodPerDayGr / 1000;
    let totalFoodEaten = (dogFoodPerDayKg + catFoodPerDayKg + turtleFoodPerDayKg) * daysAway;
    
    if(foodAvailable >= totalFoodEaten) {
        let leftOver = foodAvailable - totalFoodEaten;
        console.log(`${Math.floor(leftOver)} kilos of food left.`);       

    } else {
        let neededFood = totalFoodEaten - foodAvailable; 
        console.log(`${Math.ceil(neededFood)} more kilos of food are needed.`);
        
    }

}

pets(2, 10, 1, 1, 1200);
pets(5, 10, 2.1, 0.8, 321); 