function stepsGoal(array) {
let goal = 10000;        // The goal we're trying to reach
let sum = 0;             // How many steps we've taken so far
let index = 0;           // Starting at the first item in the array
let input = array[index]; // First item in the input array


    while (sum < goal) { // keep looping until the total steps (sum) is at leas 10000
        if (input === "Going home") {
            index++; //Read the next number (how many steps they walked to get home)
            let finalSteps = Number(array[index]);
            sum += finalSteps; // Add to sum

            if (sum >= goal) { // have we reached the goal?
                console.log(`Goal reached! Good job!`);
                console.log(`${sum - goal} steps over the goal!`);
            } else {
                console.log(`${goal - sum} more steps to reach goal.`);
            }
            break; // in case yes, stop the program
        }

        // if they didn;t say "going home"
        let steps = Number(input); //convert to number
        sum += steps; // add to total steps

        index++; // go to next item in the list
        input = array[index]; // ❗ update input
    }

    if (sum >= goal && input !== "Going home") { // after the loop stops we have either reached the goal or not
        console.log(`Goal reached! Good job!`);
        console.log(`${sum - goal} steps over the goal!`);
    }
} // this last if comes twice, because wen eed to check if the goal is been reached after she says "going home" or not. I was wonderin ghy that was repeated

stepsGoal(["1500", "3000", "250", "1548", "2000", "Going home", "2000"]);


