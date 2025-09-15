function pairs(input) {
    let pairsCount = Number(input[0]);
    let firstPairSum = Number(input[1]) + Number(input[2]);
    let maxDiff = 0;

    for (let i = 3; i < input.length; i += 2) {
        let currentPairSum = Number(input[i]) + Number(input[i + 1]);
        let diff = Math.abs(currentPairSum - firstPairSum);

        if (diff > maxDiff) {
            maxDiff = diff; // to update the highest difference
        }

        firstPairSum = currentPairSum; //updates the "previous pair's sum" so that on the next loop iteration, you can compare the next pair to the one you just looked at.
    }
    if (maxDiff === 0) {
        console.log(`Yes, value=${firstPairSum}`);
    } else {
        console.log(`No, maxdiff=${maxDiff}`);
    }
}

pairs(["3", "1", "2", "0", "3", "4", "-1"]);