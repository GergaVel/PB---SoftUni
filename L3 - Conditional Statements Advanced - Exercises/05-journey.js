 function journey (arg1,arg2){
 let budget = Number(arg1);
 let season = arg2; 

 let cost = 0;
 let destination = "";
 let type = "";

 if(budget <= 100){
    destination = "Bulgaria";

    if(season === "summer"){
        cost = budget * 0.30;
        type = "Camp";
    } else {
        cost = budget * 0.70;
        type = "Hotel";
    }

} else if (budget <= 1000) {
    destination = "Balkans";
    if(season === "summer"){
        cost = budget * 0.40;
        type = "Camp";
    } else {
        cost = budget * 0.80;
        type = "Hotel"; 
    }
} else {
    destination = "Europe";
    cost = budget * 0.90;
    type = "Hotel"; 

}

    console.log(`Somewhere in ${destination}`);
    console.log(`${type} - ${cost.toFixed(2)}`);
    
    
}


journey(50, "summer");
journey(75, "winter");
journey(312, "summer");
journey(678.53, "winter");
journey(1500,"summer");
