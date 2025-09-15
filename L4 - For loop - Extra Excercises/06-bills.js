function bills(input) {
    let monthsCount = Number(input[0]);

    let electricityBill = 0;
    let waterBill = 0;
    let internetBill = 0;
    let otherBills = 0;

    for (let i = 1; i <= monthsCount; i++){
        let currentElectricity = Number(input[i])
        electricityBill += currentElectricity;

        waterBill += 20;
        internetBill += 15;        
        otherBills += (currentElectricity + 20 + 15) * 1.20      
    }

    let averageCosts = (electricityBill + waterBill + internetBill + otherBills) / monthsCount;

    console.log(`Electricity: ${electricityBill.toFixed(2)} lv`);
    console.log(`Water: ${waterBill.toFixed(2)} lv`);
    console.log(`Internet: ${internetBill.toFixed(2)} lv`);
    console.log(`Other: ${otherBills.toFixed(2)} lv`);
    console.log(`Average: ${averageCosts.toFixed(2)} lv`);
    
}

bills(["5", "68.63", "89.25", "132.53", "93.53", "63.22"])