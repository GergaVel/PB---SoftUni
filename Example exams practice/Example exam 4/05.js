
function oscars (input){

    let actorsName = input[0];
    let totalPoints = Number(input[1]);
    let judgeCount = Number(input[2]);
    
    

    for (let i = 3; i < judgeCount * 2 + 3; i +=2){
        let judgeName = input[i];
        let judgePoints = Number(input[i + 1]);
        let judgeNamePoints = Number(judgeName.length);
        let points = 0; 

        points = (judgeNamePoints * judgePoints) / 2;

       
       totalPoints += points;
       
       if (totalPoints > 1250.5){
            break;
        }

        

    }
    if (totalPoints > 1250.5){
        console.log(`Congratulations, ${actorsName} got a nominee for leading role with ${totalPoints.toFixed(1)}!`);          
    } else {
        let pointsNeeded = 1250.50 - totalPoints;
        console.log(`Sorry, ${actorsName} you need ${pointsNeeded.toFixed(1)} more!`);
    }


}

oscars(["Sandra Bullock", "340", "5", "Robert De Niro", "50", "Julia Roberts", "40.5", "Daniel Day-Lewis", "39.4", "Nicolas Cage", "29.9", "Stoyanka Mutafova", "33"]);