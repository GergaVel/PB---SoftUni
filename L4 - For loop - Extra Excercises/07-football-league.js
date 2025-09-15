function footballLeague (input) {
    let stadionCapacity = Number(input[0]);
    let fansCount = Number(input[1]);

    let categoryA = 0;
    let categoryB = 0;
    let categoryV = 0;
    let categoryG = 0;

    for (let i = 2; i < input.length; i++){
        let sector = input[i];

        if (sector === "A") {
            categoryA++
        } else if (sector === "B"){
            categoryB++
        } else if (sector === "V"){
            categoryV++
        } else if (sector === "G"){
            categoryG++
        }
    }

    let percentageCategoryA = (categoryA / fansCount) * 100;
    let percentageCategoryB = (categoryB / fansCount) * 100;
    let percentageCategoryV = (categoryV / fansCount) * 100;
    let percentageCategoryG = (categoryG / fansCount) * 100;
    let percentageFullStadion = (fansCount / stadionCapacity) * 100;

    console.log(`${percentageCategoryA.toFixed(2)}%`);
    console.log(`${percentageCategoryB.toFixed(2)}%`);
    console.log(`${percentageCategoryV.toFixed(2)}%`);
    console.log(`${percentageCategoryG.toFixed(2)}%`);
    console.log(`${percentageFullStadion.toFixed(2)}%`);
}

footballLeague(["76", "10", "A", "V", "V", "V", "G", "B", "A", "V", "B", "B"])