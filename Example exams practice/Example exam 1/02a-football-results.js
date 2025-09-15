function footballResults(firstMatch, secondMatch, thirdMatch) {
  let wins = 0;
  let losses = 0;
  let draws = 0;

  // First match
  let firstHome = Number(firstMatch.split(":")[0]);
  let firstAway = Number(firstMatch.split(":")[1]);
  if (firstHome > firstAway) {
    wins++;
  } else if (firstHome < firstAway) {
    losses++;
  } else {
    draws++;
  }

  // Second match
  let secondHome = Number(secondMatch.split(":")[0]);
  let secondAway = Number(secondMatch.split(":")[1]);
  if (secondHome > secondAway) {
    wins++;
  } else if (secondHome < secondAway) {
    losses++;
  } else {
    draws++;
  }

  // Third match
  let thirdHome = Number(thirdMatch.split(":")[0]);
  let thirdAway = Number(thirdMatch.split(":")[1]);
  if (thirdHome > thirdAway) {
    wins++;
  } else if (thirdHome < thirdAway) {
    losses++;
  } else {
    draws++;
  }

  console.log(`Team won ${wins} games.`);
  console.log(`Team lost ${losses} games.`);
  console.log(`Drawn games: ${draws}`);
}

footballResults("3:0", "0:2", "0:0");
