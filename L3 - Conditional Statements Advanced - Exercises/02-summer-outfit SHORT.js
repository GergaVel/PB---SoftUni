function summerOutfit(temp, dayPart) {
    let outfit = "";
    let shoes = "";

    if (temp >= 10 && temp <= 18) {
        if (dayPart === "Morning") {
            outfit = "Sweatshirt";
            shoes = "Sneakers";

        } else if (dayPart === "Afternoon" || dayPart === "Evening") {
            outfit = "Shirt";
            shoes = "Moccasins";
        }

    } else if (temp > 18 && temp <= 24) {
        if (dayPart === "Morning" || dayPart === "Evening") {
            outfit = "Shirt";
            shoes = "Moccasins";
        } else if (dayPart === "Afternoon") {
            outfit = "T-Shirt";
            shoes = "Sandals";
        }
    } else if (temp > 25) {
        if (dayPart === "Morning") {
            outfit = "T-Shirt";
            shoes = "Sandals";
        } else if (dayPart === "Afternoon") {
            outfit = "Swim Suit";
            shoes = "Barefoot";
        } else if (dayPart === "Evening") {
            outfit = "Shirt";
            shoes = "Moccasins";
        }
    }

    console.log(`It's ${temp} degrees, get your ${outfit} and ${shoes}.`);

}

summerOutfit(16, "Morning");
summerOutfit(22, "Afternoon");
