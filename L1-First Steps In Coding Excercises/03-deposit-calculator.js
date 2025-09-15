//сума = депозирана сума + срок на депозита * ((депозирана сума * годишен лихвен процент ) / 12)

function depositCalculator(depositedAmount, depositTerm, annualIntrestRate) {
    let annualIntrestDecimal = annualIntrestRate / 100;
    let sum = depositedAmount + depositTerm * ((depositedAmount * annualIntrestDecimal)/12);
    console.log(sum);
    
}

depositCalculator(200,3,5.7);