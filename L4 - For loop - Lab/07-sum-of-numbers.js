/* longer:
function sumOfNumbers(n){
    let sum = 0;

    for (let i = 0; i < n.length; i++) {
        let currentChar = n[i];
        let charAsNum = Number(currentChar);
        
        sum += charAsNum             
    }
console.log(`The sum of the digits is:${sum}`);

}

sumOfNumbers('1234');
sumOfNumbers('564891'); */


//shorter:

function sumOfNumbers(n) {
    let sum = 0;

    for (let i = 0; i < n.length; i++) {
        sum += Number(n[i]);

    }
    console.log(`The sum of the digits is:${sum}`);

}

sumOfNumbers('1234');
sumOfNumbers('564891');

