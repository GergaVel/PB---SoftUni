function average(input) {
    let n = Number(input[0]);      // how many numbers to process
    let index = 1;
    let sum = 0;

    while (index <= n) {           // process exactly n numbers
        let nextNum = Number(input[index]); // get the number at index
        sum += nextNum;            // add it to the sum
        index++;                   // move to the next number
    }

    let average = sum / n;
    console.log(average.toFixed(2)); // optional: print nicely
}


average(["4", "3", "2", "4", "2"]); 