/* This version will print everything on a new row

function building (floors, roomsPerFloor){

    for (let currentFloor = floors; currentFloor >= 1; currentFloor--){
        for (let currentRoom = 0; currentRoom < roomsPerFloor; currentRoom++){

            if(currentFloor === floors) {
                console.log(`L${currentFloor}${currentRoom}`);               
            } else if (currentFloor %2 === 0){
                console.log(`O${currentFloor}${currentRoom}`);
            } else {
                console.log(`A${currentFloor}${currentRoom}`);
            }

            }
        }
    }

building(6,4) */

// this version will create a string
function building (floors, roomsPerFloor){

    for (let currentFloor = floors; currentFloor >= 1; currentFloor--){
        let currentFloorStr = ''; 

        for (let currentRoom = 0; currentRoom < roomsPerFloor; currentRoom++){

            if(currentFloor === floors) {
                currentFloorStr += `L${currentFloor}${currentRoom} `;    // don't forget to use back ticks!    
            } else if (currentFloor %2 === 0){
                currentFloorStr += `O${currentFloor}${currentRoom} `;
            } else {
                currentFloorStr += `A${currentFloor}${currentRoom} `;
            }

            }
            console.log(currentFloorStr);
            
        }
    }

building(6,4)