//wrong - what I did first
function petShop(packsOfDogFood, pacsOfCatFood) {
    let priceDogFood = packsOfDogFood * 2.50
    let priceCatFood = pacsOfCatFood * 4
    console.log(priceDogFood + priceCatFood + "lv");
    
}

petShop(5, 4);
petShop(13,9); 

//right, gpt helped
function petShop(packsOfDogFood, packsOfCatFood) { 
    let priceDogFood = packsOfDogFood * 2.50;
    let priceCatFood = packsOfCatFood * 4;
    let totalPrice = priceDogFood + priceCatFood;
    
    console.log(totalPrice + " lv"); 
}


petShop(5, 4);
petShop(13,9);