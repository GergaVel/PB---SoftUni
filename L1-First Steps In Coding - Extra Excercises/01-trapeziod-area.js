function trapeziod (b1,b2,h) {
    let trapeziodArea = (b1+b2) * h/2
    let formattedData= trapeziodArea.toFixed(2);

    console.log(formattedData);
}

trapeziod (8, 13, 7);

/* 
result: trapeziodArea
parameters: b1,b2,h
formula: (b1+b2) * h/2


*/