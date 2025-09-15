function oscarsCeremony (rent) {
    
    let awards = rent * 0.70;
    let catering = awards * 0.85;
    let sound = catering / 2
    let totalCost = awards + catering + sound + rent;
   
    console.log(totalCost.toFixed(2));
}

oscarsCeremony(3500);