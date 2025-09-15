function oldBooks (input) {
    
    let bookSearched = input[0];
    
    // inicialization
    let index = 1; 
    let command = input[index];

    let booksChecked = 0;

    //condition
    while(command !== "No More Books") {
        let bookTitle = command;
        
        if (bookTitle === bookSearched) {
            console.log(`You checked ${booksChecked} books and found it.`);
                break;
        }       

    // Update/step
        booksChecked++
        index++
        command = input[index];              
    }

    if (command === "No More Books"){
        console.log("The book you search is not here!");
        console.log(`You checked ${booksChecked} books.`);  
    }

}
oldBooks(["The Spot", "Hunger Games", "Harry Potter", "Torronto", "Spotify", "No More Books"])

