function fuelTank(input, liters) {
    input = input.toLowerCase(); // Convert input to lowercase
    if (input === "diesel" || input === "gasoline" || input === "gas") {    
        if (liters >= 25) {
            console.log(`You have enough ${input}.`);           
        } else {
            console.log(`Fill your tank with ${input}!`);
        }
    } else {
        console.log("Invalid fuel!");                
    }
}


fuelTank('Diesel', 10);
fuelTank('Gasoline', 40);
fuelTank('Gas', 25);
fuelTank('Kerosene', 200);
