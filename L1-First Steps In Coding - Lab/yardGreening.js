function yardGreening (squareMeters) {
let fullPrice = squareMeters * 7.61;
let discountPrice = fullPrice * 0.18;
let finalPrice = fullPrice - discountPrice;
   
console.log(`The final price is: ${finalPrice} lv.`);
console.log(`The discount is: ${discountPrice} lv.`);

}

yardGreening (550)

