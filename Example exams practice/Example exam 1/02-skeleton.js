function skeleton (minToReach, secToReach, length, secPer100Km) {

    let toSec = minToReach * 60 + secToReach;
    let delay = length /120;
    let delayTimeSec = delay * 2.5;
    let martinsTime = (length / 100) * secPer100Km - delayTimeSec;

    if (toSec >= martinsTime) {
        console.log(`Marin Bangiev won an Olympic quota!`);
        console.log(`His time is ${martinsTime.toFixed(3)}.`);
    } else {
        let timeNeeded = martinsTime - toSec;
        console.log(`No, Marin failed! He was ${timeNeeded.toFixed(3)} second slower.`);
        
    }

}

skeleton (1, 20, 1546, 12);