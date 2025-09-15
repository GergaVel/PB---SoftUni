function numberWars (input){

    let namePO = input[0];
    let namePT = input[1];
    let index = 2;
    let command = input[index];

    let pointsPO = 0;
    let pointsPT = 0;
    let winner = "";
    let winnerPoints = 0;

    while (command !== "End of game"){
        let currentCardPO = Number(input[index]); 
        index++;
        let currentCardPT = Number(input[index]);
        let result = 0;

            if(currentCardPO > currentCardPT){
                result = currentCardPO - currentCardPT;
                pointsPO += result;
            } else if (currentCardPO < currentCardPT){
                result = currentCardPT - currentCardPO;
                pointsPT += result;
            } else if ( currentCardPO === currentCardPT){
                console.log(`Number wars!`);
                    index++;
                    currentCardPO = Number(input[index]); // or input[index];
                    index++;
                    currentCardPT = Number(input[index]); 
                    result = 0;
                      
                        if(currentCardPO > currentCardPT){
                            result = currentCardPO - currentCardPT;
                            winner = namePO;
                            winnerPoints = pointsPO;
                        } else if (currentCardPO < currentCardPT){
                            result = currentCardPT - currentCardPO;
                            winner = namePT;
                            winnerPoints = pointsPT;
                        }
                    console.log(`${winner} is winner with ${winnerPoints} points`);
                    
                        break;        
            }
        index++;
        command = input[index];
    }

    if (command === "End of game"){
        console.log(`${namePO} has ${pointsPO} points`);
        console.log(`${namePT} has ${pointsPT} points`);
    }
}

numberWars(["Aleks","Georgi","4","5","3","2","4","3","4","4","5","2"])