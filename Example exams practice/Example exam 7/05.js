function bestFootbalPlayer(input) {
    let bestPlayer = "";
    let maxGoals = 0;
    let bestGoals = 0;

    let index = 0;
    let command = input[index];

    while (command !== "End") {
        let name = command;
        index++;
        let goals = Number(input[index]);

        if (goals > maxGoals) {
            maxGoals = goals;
            bestPlayer = name;
            bestGoals = goals;
        }

        index++;
        command = input[index];

        if (goals >= 10) {
            break;
        }
    }

    console.log(`${bestPlayer} is the best player!`);
    if (bestGoals >= 3) {
        console.log(`He has scored ${bestGoals} goals and made a hat-trick !!!`);
    } else {
        console.log(`He has scored ${bestGoals} goals.`);
    }
}

bestFootbalPlayer(["Petrov","2","Drogba","11"]);