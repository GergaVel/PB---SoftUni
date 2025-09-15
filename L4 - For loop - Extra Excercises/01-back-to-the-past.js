function backToThePast(heritage, year) {
    let age = 18;
    let moneySpent = 0;

    for (let i = 1800; i <= year; i++) {
        if (i % 2 === 0) {
            moneySpent += 12000;

        } else {
            moneySpent += 12000 + (age * 50);
        }
        age++
    }

    

    if (heritage >= moneySpent) {
        let moneyLeft = heritage - moneySpent; 
        console.log(`Yes! He will live a carefree life and will have ${moneyLeft.toFixed(2)} dollars left.`);
    } else {
        let moneyNeeded = moneySpent - heritage;
        console.log(`He will need ${moneyNeeded.toFixed(2)} dollars to survive.`);
    }



}

backToThePast(10000.15, 1808);