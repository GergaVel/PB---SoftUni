function numDivisibleByNine(startNum, endNum){
    let sum = 0;

    for(n=startNum; n<=endNum; n++) {
        if(n % 9 === 0) {
            sum += n;
        }
    }

    console.log(`The sum: ${sum}`);
for(n=startNum; n<=endNum; n++) {
    if(n % 9 === 0) {
       console.log(n);
       ;
    }
}

}

numDivisibleByNine(100, 200);