function trainTheTrainers (input){
    
    let judgeCount = Number(input[0]);
    
    let totalGradeSum = 0; // these two are for all presentations
    let totalPresentationCount = 0;
    
    // loop preparation
    let index = 1;
    let command = input[index];

    while (command !== "Finish"){
        let presentationTitle = command;
        let presentationGradeSum = 0;

        for(let currentJudge = 1; currentJudge <= judgeCount; currentJudge++){ //because we know how many judges we have 
            index++;
            let grade = Number(input[index]);
            presentationGradeSum += grade;
            //this loop makes sure we repeat as many times as we have the judges to take all grades
        }

        let avgPresentationGrade = presentationGradeSum / judgeCount;
        console.log(`${presentationTitle} - ${avgPresentationGrade.toFixed(2)}.`);
        
        totalPresentationCount++
        totalGradeSum += avgPresentationGrade;

        index++;
        command = input[index];
    }
    
    let avgStudentGrade = totalGradeSum / totalPresentationCount;
    console.log(`Student's final assessment is ${avgStudentGrade.toFixed(2)}.`);
    
}

trainTheTrainers(["2","While-Loop","6.00","5.50","For-Loop","5.84","5.66","Finish"]);