function trekkingMania(input){
    let groupCount = Number(input[0]);

    let musalaCount = 0;
    let monblanCount = 0;
    let kilimanjaroCount = 0;
    let k2Count = 0;
    let everestCount = 0;

    for  (let i = 1; i <= groupCount; i++){
        let peopleCount = Number(input[i]);

        if (peopleCount <= 5) {
            musalaCount += peopleCount;
        } else if (peopleCount <= 12) {
            monblanCount += peopleCount;
        } else if (peopleCount <= 25) {
            kilimanjaroCount += peopleCount;
        } else if (peopleCount <= 40){
            k2Count += peopleCount;
        } else {
            everestCount += peopleCount;
        }
    }
        let totalCount = musalaCount + monblanCount + kilimanjaroCount+ k2Count + everestCount;

        let musalaPercent = (musalaCount/totalCount) * 100;
        let monblanPercent = (monblanCount/totalCount) * 100;
        let kilimanjaroPercent = (kilimanjaroCount/totalCount) * 100;
        let k2Percent = (k2Count/totalCount) * 100;
        let everestPercent = (everestCount/totalCount) * 100;

        console.log(`${musalaPercent.toFixed(2)}%`);
        console.log(`${monblanPercent.toFixed(2)}%`);
        console.log(`${kilimanjaroPercent.toFixed(2)}%`);
        console.log(`${k2Percent.toFixed(2)}%`);
        console.log(`${everestPercent.toFixed(2)}%`);
        
}

trekkingMania(["5", "25", "41", "31", "250", "6"]);