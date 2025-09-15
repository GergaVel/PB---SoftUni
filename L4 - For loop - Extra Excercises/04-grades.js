function grades (input) {
let studentsCount = Number(input[0]);
let totalGrades = 0; 

let veryGoodCount = 0;
let goodCount = 0;
let weakCount = 0;
let failedCount = 0;

for (let i = 1; i <= studentsCount; i++) {
    let grade = Number(input[i]);
    totalGrades += grade;

    if (grade >= 2.00 && grade <= 2.99){
        failedCount++;
    } else if (grade >= 3.00 && grade <= 3.99) {
        weakCount++;
    } else if (grade >= 4.00 && grade <= 4.99){
        goodCount++;
    } else if (grade >= 5.00) {
        veryGoodCount++;
    }    
}

let avarageGrade = totalGrades / studentsCount;

let veryGoodPerc = (veryGoodCount / studentsCount) * 100;
let goodPerc = (goodCount / studentsCount) * 100;
let weakPerc = (weakCount / studentsCount) * 100;
let failedPerc = (failedCount / studentsCount) * 100;

console.log(`Top students: ${veryGoodPerc.toFixed(2)}%`)
console.log(`Between 4.00 and 4.99: ${goodPerc.toFixed(2)}%`);
console.log(`Between 3.00 and 3.99: ${weakPerc.toFixed(2)}%`);
console.log(`Fail: ${failedPerc.toFixed(2)}%`);
console.log(`Average: ${avarageGrade.toFixed(2)}`);

}

grades (["10", "3.00", "2.99", "5.68", "3.01", "4", "4", "6.00", "4.50", "2.44", "5"])