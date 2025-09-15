function oscarsWeek (movieName, roomType, ticketsCount) {
    let price = 0;

    if(movieName === "A Star Is Born" && roomType === "normal") {
        price = 7.50;
    } else if(movieName === "A Star Is Born" && roomType === "luxury") {
        price = 10.50;
    } else if(movieName === "A Star Is Born" && roomType === "ultra luxury") {
        price =13.50 ;

    }else if(movieName === "Bohemian Rhapsody" && roomType === "normal") {
        price = 7.35;
    }else if(movieName === "Bohemian Rhapsody" && roomType === "luxury") {
        price = 9.45;
    }else if(movieName === "Bohemian Rhapsody" && roomType === "ultra luxury") {
        price = 12.75;

    }else if(movieName === "Green Book" && roomType === "normal") {
        price = 8.15;
    }else if(movieName === "Green Book" && roomType === "luxury") {
        price = 10.25;
    }else if(movieName === "Green Book" && roomType === "ultra luxury") {
        price = 13.25;

    }else if(movieName === "The Favourite" && roomType === "normal") {
        price = 8.75;
    }else if(movieName === "The Favourite" && roomType === "luxury") {
        price = 11.55;
    }else if(movieName === "The Favourite" && roomType === "ultra luxury") {
        price = 13.95;
    }

    let incomeTotal = price * ticketsCount;

    console.log(`${movieName} -> ${incomeTotal.toFixed(2)} lv.`)


}

oscarsWeek("A Star Is Born", "luxury", 42);