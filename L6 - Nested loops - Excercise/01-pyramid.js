//with for nested loop
function pyramid (n){
let current = 1;
let isBigger = false;
let printCurrentLine = "";

    for (let rows = 1; rows <= n; rows++){ //vertical
        for (let cols = 1; cols <= rows; cols++){ // horizontal

            if (current > n) {
                isBigger = true;
                break;
            }
            printCurrentLine += `${current} `;
            current++;
        }

        console.log(printCurrentLine);
        printCurrentLine = "";

        if(isBigger){
            break;
        }
    }
}

pyramid(3);

