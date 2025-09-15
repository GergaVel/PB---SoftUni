// with while (not nested) loop
function pyramid (maxNum){

    let currentNum = 1;
    let currentRow = 1;
    let currentRowNums = 0;
    let result = ''; 

    while (currentNum <= maxNum){
       
        if (currentRowNums === currentRow) { // ако сме на 3ти ред, трчбша да имаме 3 числа, 5ти ред - 5 числа и т.н.
            result += `\n${currentNum} `; // this "\n - adds a new row"
            currentRow++;
            currentRowNums = 1;
       } else {
            result += `${currentNum} `;
            currentRowNums++;
       }       
        currentNum++;    
    }
    
    console.log(result);    
}

pyramid (3);
