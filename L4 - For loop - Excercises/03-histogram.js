function histogram (input) {
    let numCount = input[0]; //because the first element shows us how many numbers will we check

    let count1 = 0;
    let count2 = 0;
    let count3 = 0;
    let count4 = 0;
    let count5 = 0; //5 different categories

    for(let i = 1; i <= numCount; i++) { //starting from index 1/ i < numCount + 1 (also possible)
        let num = input[i];
            if (num < 200){
                count1++
            } else if (num < 400) {
                count2++
            } else if (num < 600) {
                count3++
            } else if (num < 800) {
                count4++
            } else {
                count5++
            }
    }

    let percentage1 = (count1/numCount) * 100;
    let percentage2 = (count2/numCount) * 100;
    let percentage3 = (count3/numCount) * 100;
    let percentage4 = (count4/numCount) * 100;
    let percentage5 = (count5/numCount) * 100;

    console.log(`${percentage1.toFixed(2)}%`);
    console.log(`${percentage2.toFixed(2)}%`);
    console.log(`${percentage3.toFixed(2)}%`);
    console.log(`${percentage4.toFixed(2)}%`);
    console.log(`${percentage5.toFixed(2)}%`);
    
}


histogram([7, 800, 801, 250, 199, 399, 599, 799]);