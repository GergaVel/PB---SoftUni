function specialNumbers(N) {
    let result = '';

    for (let num = 1111; num <= 9999; num++) {
        let numStr = num + ''; // make it a string
        let isSpecial = true;

        for (let i = 0; i < numStr.length; i++) { // checking each index of the string
            let digit = Number(numStr[i]);

            if (digit === 0 || N % digit !== 0) {
                isSpecial = false;
                break;
            }
        }

        if (isSpecial) {
            result += num + ' ';// to write them on 1 row
        }
    }

    console.log(result);
}


specialNumbers(16);
