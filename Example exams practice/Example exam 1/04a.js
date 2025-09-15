function darts (input){
    let playersName = input[0];
    let totalPoints = 301;
    let index = 1;
    let command = input[index];
    let successful = 0;
    let unsuccessful = 0;

    while (command !== "Retire"){
        let field = command; //or input[index]?
        index++;
        let currentPoints = Number(input[index]);
        let result = 0;

            switch(field){
                case "Single":
                    result = currentPoints;
                    if (totalPoints >= result){
                        successful++;
                        totalPoints -= result;
                    } else if (totalPoints < result){
                        unsuccessful++;
                    }
                        break;

                case "Double":
                    result = currentPoints * 2;
                    if (totalPoints >= result){
                        successful++;
                        totalPoints -= result;
                    } else if (totalPoints < result){
                        unsuccessful++;
                    }
                        break;

                case "Triple":
                    result = currentPoints * 3;
                    if (totalPoints >= result){
                        successful++;
                        totalPoints -= result;
                    } else if (totalPoints < result){
                        unsuccessful++;
                    }
                        break;
                
            }

            if (totalPoints === 0){
                console.log(`${playersName} won the leg with ${successful} shots.`);   
                break;     
            }
        
        index++;
        command = input[index];
    }

    if (command === "Retire"){
        console.log(`${playersName} retired after ${unsuccessful} unsuccessful shots.`);   
    } 

}

darts(["Rob Cross",
"Triple",
"20",
"Triple",
"20",
"Triple",
"20",
"Triple",
"20",
"Double",
"20","Triple",
"20",
"Double",
"5",
"Triple",
"10",
"Double",
"6",
"Retire"])