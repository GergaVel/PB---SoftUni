function easterShop (input) {
    let count = Number(input[0]); //13
    let index = 1;
    let command = input[index]; // buy
    let sold = 0;
    let currentCount = 0;

    while (command !== "Close"){
        let toDo = command; // buy
        index++;
        let qty = Number(input[index]); //8

        

        if (toDo === "Buy"){
           if (qty > count){
        console.log(`Not enough eggs in store!`);
        console.log(`You can buy only ${count}.`);
            break;
        }
            count -= qty; // 13 - 8  = 5
            sold += qty; // 8
            currentCount = count - sold;

        } else if (toDo === "Fill"){
            count += qty;
            currentCount = count;
        }      


       

        index++;
        command = input[index];
    }
    

    if (command === "Close"){
        console.log(`Store is closed!`);
        console.log(`${sold} eggs sold.`); 
    }
} 


easterShop(["20",
"Fill",
"30",
"Buy",
"15",
"Buy",
"20",
"Close"])