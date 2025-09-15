/* for loop! 
let's: visitorsCount, activity, back, chest, legs, abs, shake, bar, workOut, protein;
*/

function fitnessCenter (input){

    let visitorsCount = Number(input[0]);
    let back = 0;
    let chest = 0;
    let legs = 0;
    let abs = 0;
    let shake = 0;
    let bar = 0;
    let workOut = 0;
    let boughtProtein = 0

    for(let i = 1; i < visitorsCount + 1; i++){
        let activity = input[i];

        if (activity === "Back"){
            back++;
            workOut++;
        } else if (activity === "Chest"){
            chest++;
            workOut++;
        } else if (activity === "Legs"){
            legs++;
            workOut++
        } else if (activity === "Abs"){
            abs++;
            workOut++
        } else if (activity === "Protein shake"){
            shake++;
            boughtProtein++;
        } else if (activity === "Protein bar"){
            bar++;
            boughtProtein++;
        }
    }

    console.log(`${back} - back`);
    console.log(`${chest} - chest`);
    console.log(`${legs} - legs`);
    console.log(`${abs} - abs`);
    console.log(`${shake} - protein shake`);
    console.log(`${bar} - protein bar`);
    let percentWO = (workOut / visitorsCount) * 100;
    console.log(`${percentWO.toFixed(2)}% - work out`);
    let percentPro = (boughtProtein / visitorsCount) * 100;
    console.log(`${percentPro.toFixed(2)}% - protein`);

}

fitnessCenter(["10",
"Back",
"Chest",
"Legs",
"Abs",
"Protein shake",
"Protein bar",
"Protein shake",
"Protein bar",
"Legs",
"Abs"]);