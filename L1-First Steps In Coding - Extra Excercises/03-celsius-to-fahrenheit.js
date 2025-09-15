/*  - result: fahrenheit
    - parameter: celsius and log fahrenheit.
    - let: DegreesInC, DegreesInF 
    - don't forget the .toFixed(2); 
    -  (0°C × 9/5) + 32 = 32°F*/

function conventor (degreesInC) {
let degreesInF = ((degreesInC * 9/5) + 32).toFixed(2);
console.log(degreesInF);

}

conventor (25);
conventor (0);
conventor (-5.5);
conventor (32.3);