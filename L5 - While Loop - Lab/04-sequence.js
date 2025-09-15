/* function sequence (num) {
    let k = 1;
    
    while(k <= num) {
       console.log(k);
       k = 2 * k +1;        
    } 
}

sequence(31);*/

function sequence (input) {
    let number = 1;

    while(input >= number) {
        let result = number * 2 + 1;
        console.log(number);
        number = result;

    }
    
}

sequence(31);
