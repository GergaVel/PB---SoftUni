function eggsPainting (eggSize, eggColor, eggPacksCount){
    let price = 0;

    switch(eggSize) {
        case "Large":
            switch(eggColor) {
                case "Red": price = 16; break;
                case "Green": price = 12; break;
                case "Yellow": price = 9; break; 
            }
                break;
        case "Medium":
            switch(eggColor) {
                case "Red": price = 13; break;
                case "Green": price = 9; break;
                case "Yellow": price = 7; break; 
            }
                break;
        case "Small":
            switch(eggColor) {
                case "Red": price = 9; break;
                case "Green": price = 8; break;
                case "Yellow": price = 5; break; 
            }
                break;
    } 

    totalProfit = (eggPacksCount * price) * 0.65;
    console.log(`${totalProfit.toFixed(2)} leva.`);    

}

eggsPainting("Large", "Red", 7);