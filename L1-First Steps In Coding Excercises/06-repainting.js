function repainting(nylonAmount, paintAmount, paintThinnerAmount, workersHours) {
let priceOfNylon = (nylonAmount + 2) * 1.50;
let percentagePaint = paintAmount * 0.10;
let priceOfPaint = (paintAmount + percentagePaint) * 14.50;
let priceOfPaintThinner = paintThinnerAmount * 5;
let extraCostBags = 0.40;

    let totalCostsMaterials = priceOfNylon + priceOfPaint + priceOfPaintThinner + extraCostBags;
    let gageWorkers = (totalCostsMaterials * 0.30) * workersHours;
    let totalCosts = totalCostsMaterials + gageWorkers;

    console.log(totalCosts);

}

repainting(10,11,4,8);

// Shorter version

function repainting(nylonAmount, paintAmount, paintThinnerAmount, workersHours) {
    let totalCostsMaterials = ((nylonAmount + 2) * 1.50) + ((paintAmount * 1.10) * 14.50) + (paintThinnerAmount * 5) + 0.40;
    let totalCosts = totalCostsMaterials + (totalCostsMaterials * 0.30 * workersHours);
    console.log(totalCosts);
};

repainting(10, 11, 4, 8);




