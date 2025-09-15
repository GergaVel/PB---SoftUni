function minCoins(change) {
    let coins = [200, 100, 50, 20, 10, 5, 2, 1]; 
    // This is an array of coin values, in stotinki (not leva). 
    // So 2 leva = 200 st, 1 lev = 100 st, etc. 
    // The array is sorted from largest to smallest, so we always try the biggest coin first.
    let stotinki = Math.round(change * 100); 
    // The user gives us the change in leva (like 3.27).
    // We multiply by 100 to convert to stotinki (327).
    // We use Math.round() just in case there's a floating-point rounding issue.

    let coinCount = 0; //This will keep track of how many coins we’ve used total.
    let index = 0; //This tracks which coin we're currently using (starting with index 0, which is 200).

    while (stotinki > 0) { 
        //This is the loop that runs until we’ve returned all the change.
        // As long as there's still some stotinki left, keep trying to return coins.


        let coin = coins[index];
        //We look at the current coin from the list (starting with 200).
        // This changes later as we move through the array.

        if (stotinki >= coin) {
             //Can we use this coin?
            // If the coin is smaller than or equal to the remaining stotinki, then yes ✅
            stotinki -= coin; //We subtract the coin value from the change we still need to give.
            coinCount++; //We used a coin, so we increase the count by 1.
        
        } else {
            index++; // If we can’t use the current coin (it's too big), we move to the next smaller one in the list by increasing the index.
        }
    } //The loop goes back to check: is stotinki > 0?
    // If yes, repeat.
    // If no, we're done.

    console.log(coinCount); //Finally, we print the total number of coins we used.
}


minCoins(1.23);