function fishTank (length, width, height, percentageOfWater) {
    let percentageOfWaterDecimal = percentageOfWater / 100;
    let aquariumVolumeCm = (length * width * height);
    let aquariumVolumeM = aquariumVolumeCm / 1000;
    let waterVolume = aquariumVolumeM * (1 - percentageOfWaterDecimal);
    // or waterVolume = aquariumVolumeM * (perpercentageOfWater / 100) If you didn't write the 2nd line

    console.log(waterVolume);

}

fishTank(85,75,47,17);
fishTank(105,77,89,18.5);


// Alex
function fishTank (length, width, height, percentTaken) {
    let totalVolumeCm = length + width + height;
    let totalVolumeInL = totalVolumeCm / 1000;

    let decimalTaken = percentTaken / 100;
    let spaceTaken = decimalTaken * totalVolumeInL;

    let spaceLeft = totalVolumeInL - spaceTaken;
    console.log(spaceLeft);
    
}

fishTank (85, 75, 47, 17);
