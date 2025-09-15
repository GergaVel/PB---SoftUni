function traveling(input) {
    let index = 0;
    let command = input[index];
    let isReached = false;

    while(command !== "End"){
        let destination = command;
        index++;
        let neededMoney = Number(input[index]);
        let savedMoney = 0;

            while (savedMoney < neededMoney) {
                index++;
                savedMoney += Number(input[index]);

                    if(savedMoney >= neededMoney){
                        isReached = true;
                        console.log(`Going to ${destination}!`);
                        break;
                    }
            }
        index++
        command = input[index];        
    }   
}

traveling(["Greece","1000","200","200","300","100","150","240","Spain","1200","300","500","193","423","End"]);