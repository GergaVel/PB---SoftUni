function dishwasher (input) {

    let detergentBottles = input[0];
    let detergentTotal = 750 * detergentBottles;

    let index = 1;
    let command = input[index];

    let productPerPlate = 5;
    let productPerPot = 15;

    let plateSum = 0;
    let potSum = 0;
    let loadCount = 0;

    while (command !== "End") {
        let currentDish = Number(command);
        
        loadCount++

        if (loadCount % 3 === 0){
            detergentTotal -= currentDish * productPerPot;
            potSum += currentDish; 

        } else {
            detergentTotal -= currentDish * productPerPlate;
            plateSum += currentDish;
        }

        if (detergentTotal < 0) {
            console.log(`Not enough detergent, ${Math.abs(detergentTotal)} ml. more necessary!`);
            break;
        }

        index++;
        command = input[index];
    }
    
    if (command === "End"){
    console.log("Detergent was enough!");
    console.log(`${plateSum} dishes and ${potSum} pots were washed.`);
    console.log(`Leftover detergent ${detergentTotal} ml.`);
    }
}

dishwasher(["2", "53", "65", "55", "End"]);