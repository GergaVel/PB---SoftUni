function graduation (input){
    let index = 0;
    let studentName = input[index];

    let expelsCount = 0;
    let passedYears = 0;
    let gradesSum = 0;

    while (expelsCount < 2  && passedYears < 12) {
        index++;
        let grade = Number(input[index]);

        if (grade < 4){
            expelsCount++
            continue; //go back to check if it's = 2
        } 

        gradesSum += grade;
        passedYears++;
    }
  
    if(expelsCount < 2) {
        let avarageGrade = gradesSum / passedYears;
        console.log(`${studentName} graduated. Average grade: ${avarageGrade.toFixed(2)}`);    
    } else {
        console.log(`${studentName} has been excluded at ${passedYears + 1} grade`); // ако ни късат два пъти в 3ти клас, брояча на passed years е на 2ри клас + 1 за да видим къде са ни скъсали
    }
}

graduation(["Gosho", "5" ,"5.5" ,"6" ,"5.43", "5.5", "6", "5.55", "5", "6", "6", "5.43", "5"]);