function trekkingMania(input) {
    let groupsCount = Number(input[0]);

    let count1 = 0;
    let count2 = 0;
    let count3 = 0;
    let count4 = 0;
    let count5 = 0;

    let totalPeople = 0; // Track total number of trekkers

    for (let i = 1; i < input.length; i++) {
        let peoplePerGroup = Number(input[i]);
        totalPeople += peoplePerGroup; // Sum up total people

        if (peoplePerGroup <= 5) {
            count1 += peoplePerGroup;
        } else if (peoplePerGroup <= 12) {
            count2 += peoplePerGroup;
        } else if (peoplePerGroup <= 25) {
            count3 += peoplePerGroup;
        } else if (peoplePerGroup <= 40) {
            count4 += peoplePerGroup;
        } else {
            count5 += peoplePerGroup;
        }
    }

    // Now calculate percentages based on total people
    let percentage1 = (count1 / totalPeople) * 100;
    let percentage2 = (count2 / totalPeople) * 100;
    let percentage3 = (count3 / totalPeople) * 100;
    let percentage4 = (count4 / totalPeople) * 100;
    let percentage5 = (count5 / totalPeople) * 100;

   
}

// Test case
trekkingMania(["5", "25", "41", "31", "250", "6"]);