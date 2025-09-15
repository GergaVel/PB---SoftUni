// My version - FIRST TAKS I RESOLVED ON MUY OWN!!! 
function cake (input) {
    
    let w = Number(input[0]);
    let l = Number(input[1]);
    let totalPieces = w * l;
       

    let index = 2;
    let command = input[index];


    while (command !== "STOP") {
                            
        let piecesTaken = command;
        totalPieces -= Number(piecesTaken);
        index++

         if (totalPieces <= 0){
                    let diffA = Math.abs(totalPieces);
                    console.log(`No more cake left! You need ${diffA} pieces more.`);   
                    break;         
            }
        command = input[index];
    }
    if (command === "STOP"){
        console.log(`${totalPieces} pieces are left.`);
    }
    
}

cake(["10","2","2","4","6","STOP"]);

//shorter version
function cake(input) {
    let w = Number(input[0]);
    let l = Number(input[1]);
    let totalPieces = w * l;

    let index = 2;
    let command = input[index];

    while (command !== "STOP") {
        totalPieces -= Number(command);
        index++;

        if (totalPieces <= 0) {
            console.log(`No more cake left! You need ${Math.abs(totalPieces)} pieces more.`);
            return;
        }

        command = input[index];
    }

    console.log(`${totalPieces} pieces are left.`);
}

cake(["10","2","2","4","6","STOP"]);