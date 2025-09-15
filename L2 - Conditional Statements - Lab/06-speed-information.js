function speedInformation(speed) {
    if(speed <= 10) {
        console.log("slow");        
    } else if(speed <= 50) {
        console.log("average");        
    } else if(speed <= 150) {
        console.log("fast");
    } else if(speed <= 1000) {
        console.log("ultra fast");        
    } else {
        console.log("extremely fast");
        
    } 
    
}

speedInformation(8);
speedInformation(49.5);
speedInformation(126);
speedInformation(160);
speedInformation(3500);