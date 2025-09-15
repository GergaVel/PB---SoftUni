function tennisRanklist (input) {
    let gamesCount = Number(input[0]);
    let totalPoints = Number(input[1]);
    let pointsSum = 0;
    let wonGames = 0;

    for (let i = 2; i < gamesCount + 2; i++){
        let currentGame = input[i];

        if (currentGame === "W"){
            pointsSum += 2000;
            totalPoints += 2000;
            wonGames++;
        } else if (currentGame === "F"){
            pointsSum += 1200;
            totalPoints += 1200;
        } else if (currentGame === "SF"){
            pointsSum += 720;
            totalPoints += 720;
        }        
    }

    let average = pointsSum / gamesCount; 
    let percentageWins = (wonGames / gamesCount) * 100;

    console.log(`Final points: ${totalPoints}`); 
    console.log(`Average points: ${Math.floor(average)}`); 
    console.log(`${percentageWins.toFixed(2)}%`); 
}

tennisRanklist(["5",
"1400",
"F",
"SF",
"W",
"W",
"SF"]);