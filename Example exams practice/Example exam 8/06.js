/* if it is an array call

function parking(input) {
    let daysCount = Number(input[0]);
    let hoursPerDay = Number(input[1]);
    
    let totalCost = 0;
    
    for (let day = 1; day <= daysCount; day++) {
        let dayTotal = 0; // ✅ reset per day
        
        for (let hour = 1; hour <= hoursPerDay; hour++) {           
            let price = 0;

            if (day % 2 === 0 && hour % 2 === 1) {
                price = 2.50;    
            } else if (day % 2 === 1 && hour % 2 === 0) {
                price = 1.25;
            } else {
                price = 1.00;
            }  
            
            dayTotal += price;
        }
        
        totalCost += dayTotal; // ✅ accumulate total cost

        console.log(`Day: ${day} - ${dayTotal.toFixed(2)} leva`);
    }
    
    console.log(`Total: ${totalCost.toFixed(2)} leva`);
}

parking(["2", "5"]); */

function parking(daysCount, hoursPerDay) {
    let totalCost = 0;
    
    for (let day = 1; day <= daysCount; day++) {
        let dayTotal = 0;
        
        for (let hour = 1; hour <= hoursPerDay; hour++) {           
            let price = 0;

            if (day % 2 === 0 && hour % 2 === 1) {
                price = 2.50;    
            } else if (day % 2 === 1 && hour % 2 === 0) {
                price = 1.25;
            } else {
                price = 1.00;
            }  
            
            dayTotal += price;
        }
        
        totalCost += dayTotal;

        console.log(`Day: ${day} - ${dayTotal.toFixed(2)} leva`);
    }
    
    console.log(`Total: ${totalCost.toFixed(2)} leva`);
}

// Call like this:
parking(2, 5);

