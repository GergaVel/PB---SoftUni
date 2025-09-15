/*// You need to understand better the % addition and substraction!
function basketballEquipment (annualFee) {
let shoes = annualFee * 0.60;
let sportswear = shoes * 0.80;
let ball = sportswear * 0.25
let accessories = ball * 0.20

let totalCost = annualFee + shoes + sportswear + ball + accessories;
console.log(totalCost);

}

basketballEquipment (550) */






function basketballEquipment (annualFee) {
    let shoes = annualFee * 0.60;
    let sportsWear = shoes * 0.80;
    let ball = sportsWear * 0.25; // Alex suggested to write 1/4, works too 'let ball = (1/4) * sportsWear'
    let accessories = ball * 0.20; //Alex suggested to write 1/5, works too 'let accessories = (1/5) * ball'
    totalCost = annualFee + shoes + sportsWear + ball + accessories
    console.log(totalCost);   

}

basketballEquipment (365)
