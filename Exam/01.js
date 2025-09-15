function solve (peopleCount, nightsCount, transportCards, museumTickets){

    let totalPerPerson = (nightsCount * 20) + (transportCards * 1.60) + (museumTickets * 6);
    let totalCostGroup = peopleCount * totalPerPerson;
    totalCostGroup *= 1.25;

    console.log(totalCostGroup.toFixed(2));
    
}

solve(20, 14, 30, 6);

