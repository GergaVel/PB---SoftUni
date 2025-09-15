function cinema (type, r, c) {
totalIncome = 0;
   
if(type === "Premiere") {
    totalIncome = 12 * r * c;
} else if (type === "Normal") {
    totalIncome = 7.5 * r * c;
} else if (type === "Discount"){ 
    totalIncome = 5 * r * c;
}

console.log(`${totalIncome.toFixed(2)} leva`);

}

cinema("Premiere", 10, 12);
cinema("Normal", 21, 13);
cinema("Discount", 12, 30);