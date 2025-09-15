function logistics(input) {
    let loadsCount = Number(input[0]);

    let minibusCount = 0;
    let truckCount = 0;
    let trainCount = 0;

    let totalTons = 0;

    for (let i = 1; i <= loadsCount; i++) {
        let loadWeight = Number(input[i]);  // fixed typo here
        totalTons += loadWeight;

        if (loadWeight <= 3) {
            minibusCount += loadWeight;
        } else if (loadWeight <= 11) {
            truckCount += loadWeight;  // fixed typo here
        } else {
            trainCount += loadWeight;  // fixed typo here
        }
    }

    let averagePricePerTon = (minibusCount * 200 + truckCount * 175 + trainCount * 120) / totalTons;

    let minibusPercent = (minibusCount / totalTons) * 100;
    let truckPercent = (truckCount / totalTons) * 100;
    let trainPercent = (trainCount / totalTons) * 100;

    console.log(averagePricePerTon.toFixed(2));
    console.log(`${minibusPercent.toFixed(2)}%`);
    console.log(`${truckPercent.toFixed(2)}%`);
    console.log(`${trainPercent.toFixed(2)}%`);
}

logistics(["4", "1", "5", "16", "3"]);
