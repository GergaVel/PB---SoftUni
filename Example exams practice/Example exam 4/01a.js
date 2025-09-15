function movieProfit (name, daysCount, ticketsCount, ticketPrice, percentageProfit){
    let totalProfit = daysCount * ticketsCount * ticketPrice;
    let profitForCinema = totalProfit * percentageProfit / 100;
    totalProfit -= profitForCinema;



    console.log(`The profit from the movie ${name} is ${totalProfit.toFixed(2)} lv.`);
}

movieProfit("The Programmer", 20, 500, 7.50, 7);