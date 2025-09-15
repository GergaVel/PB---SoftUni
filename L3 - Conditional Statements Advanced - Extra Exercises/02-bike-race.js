// switch for the trails + if within?
// trail type with different prices, check how this works - can it be all together in the switch or we need if/else?
// discounts:check on the word! if/else! maybe the previous one too? to combine?
// in: juniorsCount, seniorsCount, trailType
// out: donatedSum.toFixed(2)

function bikeRace (juniorsCount, seniorsCount, trailType) {

    let juniorsFee = 0;
    let seniorsFee = 0;
    
    switch (trailType) {
        case "trail":
            juniorsFee = 5.50;
            seniorsFee = 7;
                break;

        case "cross-country":
            juniorsFee = 8;
            seniorsFee = 9.50;
                break;

        case "downhill":
            juniorsFee = 12.25;
            seniorsFee = 13.75;
                break;

        case "road":
            juniorsFee = 20;
            seniorsFee = 21.50;
    }

    let totalParticipants = juniorsCount + seniorsCount;

    if(trailType === "cross-country" && totalParticipants >= 50) {
        juniorsFee *= 0.75;
        seniorsFee *= 0.75;
    } 
   
   
    let totalIncome = juniorsCount * juniorsFee + seniorsCount * seniorsFee;
    totalIncome *= 0.95

    console.log(totalIncome.toFixed(2));
    
}   


bikeRace(10, 20, "trail");
bikeRace(21, 26, "cross-country");
bikeRace(30,25, "cross-country");
bikeRace(10, 10, "downhill");
bikeRace(3, 40, "road");