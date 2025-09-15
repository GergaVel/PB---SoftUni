function triangle (a,h) {
let triangleArea = a * h / 2;
let formattedData = triangleArea.toFixed(2);
console.log(formattedData);

}

triangle (20, 30);
triangle (15, 35);
triangle (7.75, 8.45);
triangle (1.23456, 4.56789);

// Shorter
function triangle (a,h) {
    let triangleArea = (a * h / 2).toFixed(2);
    console.log(triangleArea);
    
    }
    
    triangle (20, 30);
    triangle (15, 35);
    triangle (7.75, 8.45);
    triangle (1.23456, 4.56789);
