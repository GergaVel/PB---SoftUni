function multiplicationTable (num) {
    for(let i = 1; i <= 10; i++) {
        sum = Number(i) * num;
        console.log(`${i} * ${num} = ${sum}`);
        
    }
}

multiplicationTable (6)