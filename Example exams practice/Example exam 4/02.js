function movieDay (shootingTime, scenesCount, scenesLength){
    // prep = 15% of shootingTime;

    let currentTime = (scenesCount * scenesLength) + (shootingTime * 0.15);

    if (shootingTime >= currentTime){
        let timeLeft = shootingTime - currentTime;
        console.log(`You managed to finish the movie on time! You have ${Math.round(timeLeft)} minutes left!`);        
    } else {
        let timeNeeded = currentTime - shootingTime;
        console.log(`Time is up! To complete the movie you need ${timeNeeded} minutes.`);        
    }

}

movieDay(60, 15, 3);