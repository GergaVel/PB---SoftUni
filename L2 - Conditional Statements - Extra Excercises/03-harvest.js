function harvest( vineArea, kgGrapesSqM, wishedProduction, workersCount) {
let area = vineArea * 0.4;
let vineQty = area * kgGrapesSqM
let totalProduction = vineQty / 2.5;

if(totalProduction>= wishedProduction) {
    let wineOver = totalProduction - wishedProduction;
    let winePerWorker = wineOver / workersCount;

    console.log(`Good harvest this year! Total wine: ${Math.floor(totalProduction)} liters.`);
    console.log(`${Math.ceil(wineOver)} liters left -> ${Math.ceil(winePerWorker)} liters per person.`);
} else {
    let notReachedGoal = wishedProduction - totalProduction
    console.log(`It will be a tough winter! More ${Math.floor(notReachedGoal)} liters wine needed.`);
    
}

}

harvest(650, 2, 175, 3);
harvest(1020, 1.5, 425, 4);