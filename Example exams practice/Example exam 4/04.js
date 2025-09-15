function cinema(input) {

    let salonCapacity = Number(input[0]);
    let index = 1;
    let command = input[index];
    let spotsTaken = 0;

    while (command !== "Movie time") {
        let peopleGoingIn = Number(input[index]);
        spotsTaken += peopleGoingIn;

        let profit = peopleGoingIn * 5;

        if (peopleGoingIn % 3 === 0) {
            profit -= 5;
        }

        if (spotsTaken >= salonCapacity) {                      
            break;
        }

        index++;
        command = input[index];
    }

    let freeSpots = salonCapacity - spotsTaken;

    if (spotsTaken >= salonCapacity) {
        console.log(`The cinema is full`);  
        console.log(`Cinema income - ${profit} lv.`);                 
            
    } else if (command === "Movie time"){
        console.log(`There are ${freeSpots} seats left in the cinema.`);        
    }  
    

}

cinema(["60",
    "10",
    "6",
    "3",
    "20",
    "15",
    "Movie time!"]);