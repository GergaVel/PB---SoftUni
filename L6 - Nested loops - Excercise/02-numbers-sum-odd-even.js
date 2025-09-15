function equalSumsEvenOddPositions(start, end){ 
   let result = '';

    for(let currentNum = start; currentNum <= end; currentNum++){
        let evenPositionSum = 0;
        let oddPositionSum = 0;
        

        let currentNumStr = currentNum + ''; // a function I didn't know about! super cool!

        for (let i = 0; i < currentNumStr.length; i++){
            let currentDigit = Number(currentNumStr[i]);
            
            if (i % 2 === 0){
                evenPositionSum += currentDigit;
            } else {
                oddPositionSum += currentDigit;
            }
        }
        
        if (evenPositionSum === oddPositionSum){
            result += currentNumStr + ' ';         
        }
    }

    console.log(result);   
}

equalSumsEvenOddPositions(100000, 100050);
