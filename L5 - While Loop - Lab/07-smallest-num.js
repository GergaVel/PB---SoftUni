function smallestNum (array) {
    let index = 0;
    let input = array[index];
    let num = Number.MAX_SAFE_INTEGER; //in case you get negative elements. Tht's why we don't start from 0;
    

    while(input !== "Stop") {
       let currentNum = Number(input);

            if (currentNum < num){
            num = currentNum;
            }
               
       index++
       input = array[index];       
    }
console.log(num);

}

smallestNum(["100","99","80","70","Stop"])