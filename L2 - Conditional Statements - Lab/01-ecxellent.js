/*function excellentGrade (grade) {
if (grade >= 5.50){
console.log('Excellent!');
} else {
    console.log('You should study more!');
 }
}

excellentGrade (5)*/

function excellentGrade (grade) {
    if (grade >= 5.50){
    console.log('Excellent!');
    } else if (grade >= 4.50) {
    console.log('Very good!');
    } else if (grade >= 3.50) {
        console.log('Good!');
    } else if ( grade >= 3) {
        console.log ('Fair!'); 
    } else {
        console.log('Exam failed! You need to study more!');
    }
    }
    
    excellentGrade (4.49)
