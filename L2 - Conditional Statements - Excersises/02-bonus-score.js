function bonusScore(points) {
    let bonus = 0; // ще бъде променяна после 

    if (points <= 100) {
        bonus = 5;    
    } else if (points <= 1000) {
        bonus = points * 0.2;
    } else {
        bonus = points * 0.1;
    }

    if (points % 2 === 0) {
        bonus += 1; //към сегашния резултат добави 1 точка! bonus = 1; IS WRONG! It will set bonus to 1;
    } else if (points % 10 === 5) {
        bonus += 2; // ако модулно разделиш число на 10, остатъка е винаги последната цифра. 17 : 10 = 1 (10 се съдърша веднъж) --> 17 - 10 = 7. Друг пример: 39 : 10 = 3 (3*10=30) --> 39 - 30 = 9
    }

    console.log(bonus);
    console.log(bonus + points);
    
    
}

bonusScore(20);