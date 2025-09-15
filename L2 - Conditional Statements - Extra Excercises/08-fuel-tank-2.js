/*function fuelTank2(input1, liters, input2) {
    input1 = input1.toLowerCase();
    input2 = input2.toLowerCase();

    if(input1 === "gas") {        
            let fuelCost = 0.93 * liters
        if(input2 === "yes") {
           let discountPrice = fuelCost - (0.08 * liters)
           console.log(discountPrice.toFixed(2));          
        } else if (input2 === "no") {
            console.log(fuelCost.toFixed(2));            
        }

    } else if (input1 === "gasoline") {
        let fuelCost = 2.22 * liters
        if(input2 === "yes") {
           let discountPrice = fuelCost - (0.18 * liters)
           console.log(discountPrice.toFixed(2));          
        } else if (input2 === "no") {
            console.log(fuelCost.toFixed(2));
        }
    
    } else if (input1 === "diesel") {
        let fuelCost = 2.33 * liters
        if(input2 === "yes") {
           let discountPrice = fuelCost - (0.12 * liters)
           console.log(discountPrice.toFixed(2));          
        } else if (input2 === "no") {
            console.log(fuelCost.toFixed(2));
        }    
    }

} VERY LONG!!*/

    function fuelTank2(input1, liters, input2) {
        input1 = input1.toLowerCase();  // Standardize case
        input2 = input2.toLowerCase();
    
        let fuelCost;
    
        if (input1 === "gas") {
            fuelCost = 0.93 * liters;
            if (input2 === "yes") {
                fuelCost -= (0.08 * liters);  // Subtract fixed discount per liter
            }
    
        } else if (input1 === "gasoline") {
            fuelCost = 2.22 * liters;
            if (input2 === "yes") {
                fuelCost -= (0.18 * liters);  // Subtract fixed discount per liter
            }
    
        } else if (input1 === "diesel") {
            fuelCost = 2.33 * liters;
            if (input2 === "yes") {
                fuelCost -= (0.12 * liters);  // Subtract fixed discount per liter
            }
        } 
    
        // Apply volume-based discount
        if (liters >= 20 && liters <= 25) {
            fuelCost *= 0.92;  // 8% discount
        } else if (liters > 25) {
            fuelCost *= 0.90;  // 10% discount
        }
    
        console.log(`${fuelCost.toFixed(2)} lv.`);  // Display final price
    }
    
     
   
fuelTank2("Gas", 30, "Yes");
fuelTank2("Gasoline", 25, "No");
fuelTank2("Diesel", 19, "No");