function multiplicationTable (){
    for (let numOne = 1; numOne <= 10; numOne++){
        for (let numTwo = 1; numTwo <= 10; numTwo++){
            let result = numOne * numTwo;
            console.log(`${numOne} * ${numTwo} = ${result} `);            
        }
    }
}

multiplicationTable();