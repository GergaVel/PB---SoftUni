function intervals(input) {
    let turnsCount = Number(input[0]);

    let category1 = 0;
    let category2 = 0;
    let category3 = 0;
    let category4 = 0;
    let category5 = 0;
    let category6 = 0;

    let points = 0;

    for (let i = 1; i <= turnsCount; i++) {
        let num = Number(input[i]);

        if (num >= 0 && num <= 9) {
            category1++;
            points += num * 0.2;

        } else if (num >= 10 && num <= 19) {
            category2++;
            points += num * 0.30;

        } else if (num >= 20 && num <= 29) {
            category3++;
            points += num * 0.40;

        } else if (num >= 30 && num <= 39) {
            category4++;
            points += 50;

        } else if (num >= 40 && num <= 50) {
            category5++;
            points += 100;

        } else {
            category6++;
            points = points / 2; // Be careful here: this keeps halving if many invalids
        }
    }

    let category1Perc = (category1 / turnsCount) * 100;
    let category2Perc = (category2 / turnsCount) * 100;
    let category3Perc = (category3 / turnsCount) * 100;
    let category4Perc = (category4 / turnsCount) * 100;
    let category5Perc = (category5 / turnsCount) * 100;
    let category6Perc = (category6 / turnsCount) * 100;

    console.log(points.toFixed(2));
    console.log(`From 0 to 9: ${category1Perc.toFixed(2)}%`);
    console.log(`From 10 to 19: ${category2Perc.toFixed(2)}%`);
    console.log(`From 20 to 29: ${category3Perc.toFixed(2)}%`);
    console.log(`From 30 to 39: ${category4Perc.toFixed(2)}%`);
    console.log(`From 40 to 50: ${category5Perc.toFixed(2)}%`);
    console.log(`Invalid numbers: ${category6Perc.toFixed(2)}%`);
}

intervals(["10", "43", "57", "-12", "23", "12", "0", "50", "40", "30", "20"]);
