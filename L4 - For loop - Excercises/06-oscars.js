function oscars(input) {
    let actorName = input[0];
    let points = Number(input[1]);
    let judgeCount = Number(input[2]);


    for (let i = 3; i < judgeCount * 2 + 3; i += 2) {
        let judgeName = input[i];
        let judgePoints = Number(input[i + 1]);

        points += judgeName.length * judgePoints / 2;

        if (points > 1250.5) {
            console.log(`Congratulations, ${actorName} got a nominee for leading role with ${points.toFixed(1)}!`);
            break;
        }

    }
    if (points <= 1250.50) {
        let pointsNeeded = 1250.50 - points
        console.log(`Sorry, ${actorName} you need ${pointsNeeded} more!`);
    }
}

oscars(["Zahari Baharov", "205", 4, "Johnny Depp", "45", "Will Smith", "29", "Jet Lee", "10", "Matthew Mcconaughey", "39"]);