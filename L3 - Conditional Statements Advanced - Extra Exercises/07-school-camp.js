function schoolCamp(season, groupType, studentsCount, nightsCount) {
    let price = 0;

    if((groupType === "girls" || groupType === "boys") && season === "Winter") {
        price = 9.60;
    } else if ((groupType === "girls" || groupType === "boys") && season === "Spring") {
        price = 7.20;
    } else if ((groupType === "girls" || groupType === "boys") && season === "Summer"){
        price = 15;

    } else if (groupType === "mixed" && season === "Winter") {
        price = 10;
    } else if (groupType === "mixed" && season === "Spring") {
        price = 9.50;
    } else if (groupType === "mixed" && season === "Summer") {
        price = 20;
    }

    let endPrice = studentsCount * price * nightsCount;

    if(studentsCount >= 50) {
        endPrice *= 0.50;
    } else if (studentsCount >= 20 && studentsCount < 50) {
        endPrice *= 0.85;
    } else if ( studentsCount >= 10 && studentsCount < 20){
        endPrice *= 0.95;
    }

    let sport = "";

    if(groupType === "girls" && season === "Winter"){
        sport = "Gymnastics";
    } else if (groupType === "girls" && season === "Spring") {
        sport = "Athletics";        
    } else if (groupType === "girls" && season === "Summer") {
        sport = "Volleyball";

    } else if (groupType === "boys" && season === "Winter") {
        sport = "Judo";
    } else if (groupType === "boys" && season === "Spring") {
        sport = "Tennis";
    }else if (groupType === "boys" && season === "Summer") {
        sport = "Football";

    } else if (groupType === "mixed" && season === "Winter") {
        sport = "Ski";
    } else if (groupType === "mixed" && season === "Spring") {
        sport = "Cycling";
    }else if (groupType === "mixed" && season === "Summer") {
        sport = "Swimming";

    }
    console.log(`${sport} ${endPrice.toFixed(2)} lv.`);
}

schoolCamp("Winter", "mixed", 9, 15);