
function seriseCalculator (name, seasonsCount, episodesCount, lengthOfEpisode) {
    lengthOfEpisode *= 1.20;
    let extraTime = seasonsCount * 10;
    let totalTime = (seasonsCount * episodesCount * lengthOfEpisode) + extraTime;

    console.log(`Total time needed to watch the ${name} series is ${Math.floor(totalTime)} minutes.`);

}

seriseCalculator("Lucifer", 3, 18, 55);