/* my solution , but judge gave me only 50/100 - FOR A STUPID =!!!!!
function newHouse(flowerType, flowerCount, budget) {
    let price = 0;
    switch (flowerType) {
        case "Roses":
            price = 5 * flowerCount;
            if (flowerCount > 80) {
                price *= 0.90;
            }
            break;

        case "Dahlias":
            price = 3.80 * flowerCount;
            if (flowerCount > 90) {
                price *= 0.85;
            }
            break;

        case "Tulips":
            price = 2.80 * flowerCount;
            if (flowerCount > 80) {
                price *= 0.85;
            }
            break;

        case "Narcissus":
            price = 3 * flowerCount;
            if (flowerCount < 120) {
                price *= 1.15;
             }
             break;

        case "Gladiolus":
             price = 2.50 * flowerCount;
             if (flowerCount < 80) {
                 price *= 1.20;
              }
              break;
}


if (budget >= price) {
    let moneyLeft = budget - price;
    console.log(`Hey, you have a great garden with ${flowerCount} ${flowerType} and ${moneyLeft.toFixed(2)} leva left.`);
} else {
    let moneyNeeded = price - budget
    console.log(`Not enough money, you need ${moneyNeeded.toFixed(2)} leva more.`);
}
   
}

newHouse("Roses", 55, 250);
newHouse("Tulips", 88, 260); */

function newHouse (arg1, arg2, arg3) {
    let type = arg1;
    let count = Number(arg2);
    let budget = Number(arg3);

    let price = 0; 
    switch (type) {
        case "Roses":
            price = 5 * count;
            if (count > 80) {
                price *= 0.90;
            }
            break;

        case "Dahlias":
            price = 3.80 * count;
            if (count > 90) {
                price *= 0.85;
            }
            break;

        case "Tulips":
            price = 2.80 * count;
            if (count > 80) {
                price *= 0.85;
            }
            break;

        case "Narcissus":
            price = 3 * count;
            if (count < 120) {
                price *= 1.15;
             }
             break;

        case "Gladiolus":
             price = 2.50 * count;
             if (count < 80) {
                 price *= 1.20;
              }
              break;
}

if (budget >= price) {
    let moneyLeft = budget - price; 
    console.log(`Hey, you have a great garden with ${count} ${type} and ${moneyLeft.toFixed(2)} leva left.`);
} else {
    let moneyNeeded = price - budget
    console.log(`Not enough money, you need ${moneyNeeded.toFixed(2)} leva more.`);
}

}

newHouse("Roses", 55, 250);
newHouse("Tulips", 88, 260);