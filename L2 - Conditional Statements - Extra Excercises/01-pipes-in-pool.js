function pipesInPool(poolVolume, pipeOnePerH, pipeTwoPerH, hours) {
    let waterPipeOne = pipeOnePerH * hours;
    let waterPipeTwo = pipeTwoPerH * hours; 
    let waterInTotal = waterPipeOne + waterPipeTwo; 
    let pctOfWaterInTotal = (waterInTotal / poolVolume * 100).toFixed(2);

    if(waterInTotal <= poolVolume) {
        let pipeOne = (waterPipeOne / waterInTotal *100).toFixed(2);
        let pipeTwo = (waterPipeTwo / waterInTotal * 100).toFixed(2);
        console.log(`The pool is ${pctOfWaterInTotal}% full. Pipe 1: ${pipeOne}%. Pipe 2: ${pipeTwo}%.`);
                
    } else {
        let overflowLit = waterInTotal - poolVolume;
        console.log(`For ${hours} hours the pool overflows with ${overflowLit} liters.`);
                
    } 
    
}

pipesInPool(1000, 100, 120, 3);
pipesInPool(100, 100, 100, 2.5);