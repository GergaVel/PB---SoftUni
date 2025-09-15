function sumOfNumbers (start, end, magicNum){
    let count = 0;
    let isFound = false;

    for (let num1 = start; num1 <= end; num1++){
        for (let num2 = start; num2 <= end; num2++){
            count++
            
            if (num1 + num2 === magicNum){
                console.log(`Combination N:${count} (${num1} + ${num2} = ${magicNum})`);
                isFound = true;
                break;
            }
        }

        if (isFound){
            break;
        }
    }

    if (!isFound){
        console.log(`${count} combinations - neither equals ${magicNum}`);        
    }

}

sumOfNumbers(23, 24, 20);