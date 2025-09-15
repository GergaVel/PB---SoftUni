function lunchBreak(seriesName, episodeDuration, breakDuration) {
    let timeForLunch = breakDuration * 1/8;
    let timeForRest = breakDuration * 1/4;
    let timeLeft = breakDuration - timeForLunch - timeForRest;

    if(timeLeft >= episodeDuration) {
        let freeTime = Math.ceil(timeLeft - episodeDuration);
        console.log(`You have enough time to watch ${seriesName} and left with ${freeTime} minutes free time.`);               
    } else {
        let neededTime = Math.ceil(episodeDuration - timeLeft);
        console.log(`You don't have enough time to watch ${seriesName}, you need ${neededTime} more minutes.`);        
    }

}

lunchBreak("Game of Thrones", 60, 96);
lunchBreak("Teen Wolf", 48, 60);