function examPrep(input) {
   let maxBadGrades = Number(input[0]);
   
   //Initialization
   let index = 1;
   let command = input[index]; //problemName or "Enoung"
   let currentBadGrade = 0;
   let gradeSum = 0;
   let gradeCount = 0;
   let lastProblem = ""; 
   
   //Condition
    while(command !== "Enough") {
        lastProblem = command;
               
        index++;
        let problemGrade = Number(input[index]);

        if (problemGrade <= 4) {
            currentBadGrade++
        
            if (currentBadGrade === maxBadGrades){
                 console.log(`You need a break, ${currentBadGrade} poor grades.`);  
                    break;         
             }
        }    
        
        //Step/update
        index++;
        command = input[index]; 
        gradeCount++;
        gradeSum += problemGrade;
               
    }

    if (command === "Enough"){
        let avarageGrade = gradeSum / gradeCount;
         console.log(`Average score: ${avarageGrade.toFixed(2)}`);
         console.log(`Number of problems: ${gradeCount}`);
         console.log(`Last problem: ${lastProblem}`);
                  
    }
}

examPrep(["3","Money","6","Story","4","SpringTime","5","Bus","6","Enough"]);