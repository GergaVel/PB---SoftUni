function worldSwimmingRecord(record, distance, time) {
    let ivansPerformance = distance * time;
    let delay = Math.floor(distance / 15) * 12.5;
    let totalTime = ivansPerformance + delay;

    if(totalTime < record) {
        console.log(`Yes, he succeeded! The new world record is ${totalTime.toFixed(2)} seconds.`);        
    } else {
        let neededTime = totalTime - record;
        console.log(`No, he failed! He was ${neededTime.toFixed(2)} seconds slower.`)
    }

}

worldSwimmingRecord(10464, 1500, 20);
worldSwimmingRecord(55555.67, 3017, 5.03);

