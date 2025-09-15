function examTime(arg1, arg2, arg3, arg4) {
    let hourExam = Number(arg1);
    let minExam = Number(arg2);
    let hourArrive = Number(arg3);
    let minArrive = Number(arg4);

    let timeExam = hourExam * 60 + minExam; // форматиране към само един вид стойност
    let timeArrive = hourArrive * 60 + minArrive;

    let diff = Math.abs(timeExam - timeArrive); // за да нчма проблем ако е закъснял и да нчмаме отрицателни стойности
    let hours = Math.floor(diff / 60); // извличане на колко часа е закъснял/подранил
    let min = diff % 60;

    if (timeExam > timeArrive && timeExam - timeArrive > 30 ) { //timeExam - timeArrive, а не diff!
        console.log("Early");
        if (diff >= 60) { // повече от 1ч?
            if (min < 10) {
                console.log(`${hours}:0${min} hours before the start`);
            } else {
                console.log(`${hours}:${min} hours before the start`); // ако не са под 10сек
            }
        } else {
            console.log(`${min} minutes before the start`); // ако не е повече от час
        }

    } else if (timeArrive > timeExam) {
        console.log("Late");
        if (diff >= 60) { //следваме същата логика
            if (min < 10) {
                console.log(`${hours}:0${min} hours after the start`);
            } else {
                console.log(`${hours}:${min} hours after the start`);
            }
        } else {
            console.log(`${min} minutes after the start`);
        }

    } else {
        console.log("On time");
        if (min > 0) {
            console.log(`${min} minutes before the start`);
        }
    }
}

examTime(9, 30, 8, 25);
examTime(9,00, 8, 30);
examTime(16,00, 15,00);
examTime(9, 00, 10, 30);
examTime(14, 00, 13, 55);
examTime(11, 30, 8, 12);
examTime(10, 00, 10, 00);
examTime(11, 30, 10, 55);
examTime(11, 30, 12, 29);
