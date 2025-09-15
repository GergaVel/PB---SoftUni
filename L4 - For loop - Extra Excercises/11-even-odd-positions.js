function evenOddPositions(input) {
    let numCount = Number(input[0]);

    let sumOdd = 0;
    let oddMin = Number.POSITIVE_INFINITY;
    let oddMax = Number.NEGATIVE_INFINITY;
    let oddCount = 0;

    let sumEven = 0;
    let evenMin = Number.POSITIVE_INFINITY;
    let evenMax = Number.NEGATIVE_INFINITY;
    let evenCount = 0;

    for (let i = 1; i <= numCount; i++) {
        let currentNumber = Number(input[i]);

        if (i % 2 === 0) {
            // Even position
            sumEven += currentNumber;
            evenCount++;

            if (currentNumber < evenMin) {
                evenMin = currentNumber;
            }

            if (currentNumber > evenMax) {
                evenMax = currentNumber;
            }
        } else {
            // Odd position
            sumOdd += currentNumber;
            oddCount++;

            if (currentNumber < oddMin) {
                oddMin = currentNumber;
            }

            if (currentNumber > oddMax) {
                oddMax = currentNumber;
            }
        }
    }

    // Output for odd positions
    console.log(`OddSum=${sumOdd.toFixed(2)},`);
    if (oddCount === 0) {
        console.log(`OddMin=No,`);
        console.log(`OddMax=No,`);
    } else {
        console.log(`OddMin=${oddMin.toFixed(2)},`);
        console.log(`OddMax=${oddMax.toFixed(2)},`);
    }

    // Output for even positions
    console.log(`EvenSum=${sumEven.toFixed(2)},`);
    if (evenCount === 0) {
        console.log(`EvenMin=No,`);
        console.log(`EvenMax=No`);
    } else {
        console.log(`EvenMin=${evenMin.toFixed(2)},`);
        console.log(`EvenMax=${evenMax.toFixed(2)}`);
    }
}

evenOddPositions(["6", "2", "3", "5", "4", "2", "1"]);