function careOfPuppy (input){
    let foodQty = Number(input[0]) * 1000;
    let foodEaten = 0;

    let index = 1;
    let command = input[index];

    while (command !== "Adopted"){
        let currentMeal = Number(command);
        foodEaten += currentMeal;      
        

        index++;
        command = input[index];

        if (command === "Adopted"){
           
            if (foodQty >= foodEaten){
                let foodLeft = foodQty - foodEaten;
            console.log(`Food is enough! Leftovers: ${foodLeft} grams.`);            
            } else {
                let foodNeeded = foodEaten - foodQty;
            console.log(`Food is not enough. You need ${foodNeeded} grams more.`);
            }
        }


    }
}

careOfPuppy(["4","130","345","400","180","230","120","Adopted"]);