function sumPrimeNonPrime (input){
    let primeNumSum = 0;
    let nonPrimeNumsSum = 0; 

    let index = 0;
    let command = input[index];

    while (command !== 'stop'){
        let num = Number(command);
        
        if (num < 0){
            console.log("Number is negative.");
            index++;
            command = input[index];
            continue; // кодът по-долу няма да се изпълни, а ще се мине на следшащата съпка            
        }

        let isPrime = true;

        for (let divisor = 2; divisor < num; divisor++){
            if (num % divisor === 0){
                isPrime = false;
                break; //веднъж установим ли, че се дели на още нещо, автоматично спираме цикъла --> not prime
            }
        }

        if (isPrime){
            primeNumSum += num;
        } else {
            nonPrimeNumsSum += num;
        }         

        index++;
        command = input[index];
    }

    console.log(`Sum of all prime numbers is: ${primeNumSum}`);
    console.log(`Sum of all non prime numbers is: ${nonPrimeNumsSum}`);
}

sumPrimeNonPrime(["3", "9", "0", "7", "19", "4", "stop"]);
