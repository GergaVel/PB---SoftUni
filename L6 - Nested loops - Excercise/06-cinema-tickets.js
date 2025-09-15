function cinemaTickets(input) {
    let studentTickets = 0;
    let standardTickets = 0;
    let kidTickets = 0;

    let index = 0;
    let command = input[index];

    while (command !== 'Finish') {
        let movieTitle = command;

        index++;
        let totalSeats = Number(input[index]);
        let takenSeats = 0;

        index++;
        let command1 = input[index];

        while (command1 !== 'End') {
            let ticketType = command1;

            if (ticketType === 'student') {
                studentTickets++;
            } else if (ticketType === 'standard') {
                standardTickets++;
            } else if (ticketType === 'kid') {
                kidTickets++;
            }

            takenSeats++;

            if (takenSeats === totalSeats) {
                break;
            }

            index++;
            command1 = input[index];
        }

        let fullPercent = (takenSeats / totalSeats) * 100;
        console.log(`${movieTitle} - ${fullPercent.toFixed(2)}% full.`);

        index++;
        command = input[index];
    }

    let totalTickets = studentTickets + standardTickets + kidTickets;

    console.log(`Total tickets: ${totalTickets}`);

    let studentPercent = (studentTickets / totalTickets) * 100;
    let standardPercent = (standardTickets / totalTickets) * 100;
    let kidPercent = (kidTickets / totalTickets) * 100;

    console.log(`${studentPercent.toFixed(2)}% student tickets.`);
    console.log(`${standardPercent.toFixed(2)}% standard tickets.`);
    console.log(`${kidPercent.toFixed(2)}% kids tickets.`);
}


cinemaTickets(["Taxi", "10", "standard", "kid", "student", "student", "standard", "standard", "End", "Scary Movie", "6", "student", "student", "student", "student", "student", "student", "Finish"]);