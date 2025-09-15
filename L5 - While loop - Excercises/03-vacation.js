function vacation(input){
    let moneyNeeded = Number(input[0]);
    let currentSaldo = Number(input[1]);

    let index = 2;
    let days = 0;
    let spendDaysInRow = 0;
   
    
    while(currentSaldo < moneyNeeded && spendDaysInRow < 5) {
        let action = input[index];
        index++;

        let amount = Number(input[index]);
        index++;

        days++;

        if (action === "spend"){
            currentSaldo -= amount;
                if(currentSaldo < 0){
                    currentSaldo = 0;
                }
            spendDaysInRow++;

        } else if (action === "save") {
            currentSaldo += amount;
            spendDaysInRow = 0;
        }
    }

    if(spendDaysInRow === 5){
        console.log("You can't save the money."); 
        console.log(`${days}`); 
    } else {
        console.log(`You saved the money for ${days} days.`);
        
    }
}

vacation(["2000","1000","spend","1200","save","2000"]);