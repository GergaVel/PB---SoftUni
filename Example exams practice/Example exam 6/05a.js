function suitcasesLoad(input){
    let totalCapacity = Number(input[0]);
    let suitcaseCount = 0;
    let allSuitcases = 0;
    

    index = 1;
    let command = input[index];

    while(command !== "End"){
        suitcaseCount++;
        
        let currentSuitcase = Number(command);
            if (suitcaseCount % 3 === 0){
                currentSuitcase *= 1.10;
            }

        allSuitcases += currentSuitcase;          
        
        

            if (totalCapacity < allSuitcases){
                console.log('No more space!');
                break;
            } 
        
            if (command === "End"){
                 console.log(`Congratulations! All suitcases are loaded!`);
                 break;
            }
            


        index++;
        command = input[index];
    }
   
    console.log(`Statistic: ${suitcaseCount} suitcases loaded.`); 

}

suitcasesLoad(["700.5",
"180",
"340.6",
"126",
"220"]);