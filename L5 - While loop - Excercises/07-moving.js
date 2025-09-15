function moving(input) {
    let w = Number(input[0]);
    let l = Number(input[1]);
    let h = Number(input[2]);
    let roomSize = w * l * h;

    let index = 3;
    let command = input[index];

    while (command !== "Done") {
        let boxes = Number(command);
        roomSize -= boxes;

        if (roomSize <= 0){
            console.log(`No more free space! You need ${Math.abs(roomSize)} Cubic meters more.`);  
                break;          
        }

        
        index++
        command = input[index];


    }

    if(command === "Done"){
        console.log(`${roomSize} Cubic meters left.`);        
    }
}

moving(["10","1","2","4","6","Done"]);