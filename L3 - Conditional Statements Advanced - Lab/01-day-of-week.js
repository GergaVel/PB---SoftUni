/* if - else solution

function dayOfWeek(dayNum) {

if(dayNum === 1) {
    console.log(`Monday`);
} else if(dayNum === 2) {
    console.log(`Tuesday`);
} else if(dayNum === 3) {
    console.log(`Wednesday`);
} else if(dayNum === 4) {
    console.log(`Thursday`);
} else if(dayNum === 5) {
    console.log(`Friday`);
}  else if(dayNum === 6) {
    console.log(`Saturday`);
} else if(dayNum === 7) {
    console.log(`Sunday`);
} else {
    console.log(`Error`);
}

}
dayOfWeek(1); */

function dayOfWeek(dayNum) {
    switch (dayNum) { // only the variable that you will compare
        case 1: //fist if
            console.log('Monday');
            break; //to close the case

        case 2:
            console.log('Tuesday');
            break;

        case 3:
            console.log('Wednesday');
            break;

        case 4:
            console.log('Thursday');
            break;

        case 5:
            console.log('Friday');
            break;

        case 6:
            console.log('Saturday');
            break;

        case 7:
            console.log('Sunday');
            break;

        default: //else statemnt
            console.log('Error');
            break;

    }
}

dayOfWeek(3);