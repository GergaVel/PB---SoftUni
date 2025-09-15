function operations (arg1, arg2, arg3) {
    let n1 = Number(arg1);
    let n2 = Number(arg2);
    let op = arg3;

    let result = 0;

    switch(op){
        case "+" : result = n1 + n2; break;      
        case "-" : result = n1 - n2; break;             
        case "*" : result = n1 * n2; break;
        
        case "/" : result = n1 / n2; break; 
        case "%" : result = n1 % n2; break; 
    }

    if(op === "+" || op === "-" || op === "*"){
        if(result % 2 === 0) {
            console.log(`${n1} ${op} ${n2} = ${result} - even`);
        } else {
            console.log(`${n1} ${op} ${n2} = ${result} - odd`);
        }
    } else if (op === "/" || op === "%") {
        if(n2 === 0) {
            console.log(`Cannot divide ${n1} by zero`);
            
        } else if (op === "/") {
           result = n1 / n2;
           console.log(`${n1} / ${n2} = ${result.toFixed(2)}`);
    } else {
           console.log(`${n1} / ${n2} = ${result}`);
    }
  }
}

operations(10,12, "+")