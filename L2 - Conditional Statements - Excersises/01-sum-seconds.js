// 35+45+44 = 124 sec 
// 124/60 = 2.0666... or 124-120=4 --> 2:04

function sumSeconds(time1, time2, time3) {
    let totalTime = time1 + time2 + time3;

    let mins = Math.floor(totalTime / 60); //извлича цялата част от делението
    let seconds = totalTime % 60; // извлича само остатъка

    if (seconds < 10) {
        console.log(`${mins}:0${seconds}`);    
    } else {
         console.log(`${mins}:${seconds}`);    
    }   
}

sumSeconds(35,45,44);
sumSeconds(22, 7, 34);
sumSeconds(50, 50, 49);
sumSeconds(14, 12, 10);
