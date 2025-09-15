function tennisRanklist(input) {
let tournamentsCount = Number(input[0]);
let startingPoints = Number(input[1]);
let pointsWon = 0;
let winCount = 0;

for (let i = 2; i < tournamentsCount + 2; i++){ 
    let result = input[i];

    if (result === "W") {
        pointsWon += 2000;
        winCount++
    } else if (result === "F") {
        pointsWon += 1200;
    } else if (result === "SF") {
        pointsWon += 720;
    }
    }

    let finalPoints = startingPoints + pointsWon;
    console.log(`Final points: ${finalPoints}`);

    let avaragePoints = pointsWon / tournamentsCount;
    console.log(`Average points: ${Math.floor(avaragePoints)}`);

    let winPercent = (winCount / tournamentsCount) * 100;
    console.log(`${winPercent.toFixed(2)}%`);   
    
    
}




tennisRanklist(["5", "1400", "F", "SF", "W", "W", "SF"]);
