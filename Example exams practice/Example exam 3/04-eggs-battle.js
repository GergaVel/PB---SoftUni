function eggsBattle(input) {
    let playerOneEggsCount = Number(input[0]);
    let playerTwoEggsCount = Number(input[1]);
    let index = 2;

    let command = input[index];

    while (command !== "End") {
        
        if (command === "one") {
            playerTwoEggsCount--;
        } else if (command === "two") {
            playerOneEggsCount--;
        }

        if (playerOneEggsCount === 0 || playerTwoEggsCount === 0) { // After each command, we check if either player has 0 eggs left. If so, we use break to exit the loop early (the game is over)
            break;
        }

        index++;
        command = input[index];
    }

    if (playerOneEggsCount === 0) {
        console.log(`Player one is out of eggs. Player two has ${playerTwoEggsCount} eggs left.`);
    } else if (playerTwoEggsCount === 0) {
        console.log(`Player two is out of eggs. Player one has ${playerOneEggsCount} eggs left.`);
    } else {
    
        console.log(`Player one has ${playerOneEggsCount} eggs left.`);
        console.log(`Player two has ${playerTwoEggsCount} eggs left.`);
    }
}

eggsBattle(["5", "4", "one", "two", "one", "two", "two", "End"]);
