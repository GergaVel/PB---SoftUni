function easterEggs(input) {
    let eggCount = Number(input[0]);

    let red = 0;
    let orange = 0;
    let blue = 0;
    let green = 0;

    let maxEggs = 0;
    let maxColor = "";

    for (let i = 1; i <= eggCount; i++) {
        let color = input[i];

        if (color === "red") {
            red++;
            if (red > maxEggs) {
                maxEggs = red;
                maxColor = "red";
            }
        } else if (color === "orange") {
            orange++;
            if (orange > maxEggs) {
                maxEggs = orange;
                maxColor = "orange";
            }
        } else if (color === "blue") {
            blue++;
            if (blue > maxEggs) {
                maxEggs = blue;
                maxColor = "blue";
            }
        } else if (color === "green") {
            green++;
            if (green > maxEggs) {
                maxEggs = green;
                maxColor = "green";
            }
        }
    }

    console.log(`Red eggs: ${red}`);
    console.log(`Orange eggs: ${orange}`);
    console.log(`Blue eggs: ${blue}`);
    console.log(`Green eggs: ${green}`);
    console.log(`Max eggs: ${maxEggs} -> ${maxColor}`);
}

easterEggs(["7","orange","blue","green","green","blue","red","green"]);