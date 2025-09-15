function sleepyTomCat(daysOff) {
    let tomsRest = 30000; 
    let workDays = 365 - daysOff; 
    let timeForPlaying = workDays * 63 + daysOff * 127; 
    let rest = tomsRest - timeForPlaying; 
    let notRest = timeForPlaying - tomsRest; 

    if (tomsRest >= timeForPlaying) {
        let timeInHRest = Math.floor(rest / 60); 
        let timeInMRest = rest % 60; 

        console.log("Tom sleeps well");
        console.log(`${timeInHRest} hours and ${timeInMRest} minutes less for play`);
    } else {
        let timeInHNoRest = Math.floor(notRest / 60); // not defining this, gave me a big error! 
        let timeInMNoRest = notRest % 60; 

        console.log("Tom will run away");
        console.log(`${timeInHNoRest} hours and ${timeInMNoRest} minutes more for play`);
    }
}

sleepyTomCat(20);
sleepyTomCat(113);