function gymnastics(countryName, toolUsed) {
let score = 0;

switch(countryName){
    case "Russia": 
        switch(toolUsed){
            case "ribbon": score = 9.100 + 9.400; break;
            case "hoop": score = 9.300 + 9.800; break;
            case "rope": score = 9.600 + 9.000 ; break;
        }
                break;

    case "Bulgaria": 
        switch(toolUsed){
            case "ribbon": score = 9.600 + 9.400; break;
            case "hoop": score = 9.550 + 9.750; break;
            case "rope": score = 9.500 + 9.400; break;
        }
                break;

    case "Italy": 
    switch(toolUsed){
        case "ribbon": score = 9.200 + 9.500; break;
        case "hoop": score = 9.450 + 9.350; break;
        case "rope": score = 9.700 + 9.150; break;
    }
            break;
}

let pointsNeeded = 20 - score;
let percentage = (pointsNeeded/20) * 100

console.log(`The team of ${countryName} get ${score.toFixed(3)} on ${toolUsed}.`);
console.log(`${percentage.toFixed(2)}%`);

}

gymnastics("Bulgaria", "ribbon");
gymnastics("Russia", "rope"); 