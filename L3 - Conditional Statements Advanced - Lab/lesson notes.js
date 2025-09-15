// USe if - else if you want to compare diapasons? if something is >= etc Use switch case when you know something is == to something else - example, first task! 
//За търсене на числови диапазони = if, switch case = за точно събпадение!

// && - all of them have to be true!
// || - one of them has to be true!

// двупосочна таблица: като има хоризонтални и вертикални параментри - можеш да комбинираш if + switch ако искаш (see task nr5)


// Todor said something interestig when you have this type of statments:
if (budget >= price) {
    let moneyLeft = budget - price; 
    console.log(`Hey, you have a great garden with ${count} ${type} and ${moneyLeft.toFixed(2)} leva left.`);
} else {
    let moneyNeeded = price - budget
    console.log(`Not enough money, you need ${moneyNeeded.toFixed(2)} leva more.`);
}
// you can do this instead:

let diff = Math.abs(budget - price);
if (budget >= price) {
    console.log(`Hey, you have a great garden with ${count} ${type} and ${moneyLeft.toFixed(2)} leva left.`);
} else {
    console.log(`Not enough money, you need ${moneyNeeded.toFixed(2)} leva more.`);
}