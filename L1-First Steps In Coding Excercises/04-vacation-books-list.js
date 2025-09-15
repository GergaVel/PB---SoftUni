/* how I did it the very first time. 
function vacationBooks (bookPages, pagesPerHour, daysToRead) {
let totalHours = bookPages / pagesPerHour;
let hoursPerDay = totalHours / daysToRead;
console.log(hoursPerDay);
}


vacationBooks (212,20,2);
vacationBooks (432,15,4);*/

//how I did it the second time - Aksed Copilot to also give me the formula I need to use)

function vacationBooks(totalPages,pagesPerHour,daysToRead) {
    let hoursPerDay = totalPages / (pagesPerHour * daysToRead);
    console.log(hoursPerDay);   

}

vacationBooks(432,15,4);