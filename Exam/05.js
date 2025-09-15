function solve(input) {
    let index = 0;
    let command = input[index];

    let meters = 5364;
    let daysCount = 1;

    while (command !== "END") {
        let nightStop = command;
        index++;
        let currentMeters = Number(input[index]);

        if (nightStop === "Yes") {
            daysCount++;
            if (daysCount > 5) {
                break;
            }
        }

        meters += currentMeters;

        if (meters >= 8848) {
            break;
        }

        index++;
        command = input[index];
    }

    if (meters >= 8848) {
        console.log(`Goal reached for ${daysCount} days!`);
    } else {
        console.log("Failed!");
        console.log(meters);
    }
}

//solve(["Yes","1254","Yes","1402","No","250","Yes","635"]);
solve(["Yes","1000","Yes","945","No","1200","END"]);