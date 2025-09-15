function hiddenMessage(input) {
    let index = 0;
    let command = input[index];

    let cFound = false;
    let oFound = false;
    let nFound = false;

    let currentWord = "";
    let finalMessage = "";

    while (command !== "End") {
        let char = command;

        // Check if the character is a letter (A-Z or a-z)
        if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {

            if (char === "c" && !cFound) {
                cFound = true;
            } else if (char === "o" && !oFound) {
                oFound = true;
            } else if (char === "n" && !nFound) {
                nFound = true;
            } else {
                currentWord += char;
            }

            // If all 3 secret letters were found, the word is complete
            if (cFound && oFound && nFound) {
                finalMessage += currentWord + " ";
                // Reset everything for the next word
                cFound = false;
                oFound = false;
                nFound = false;
                currentWord = "";
            }
        }

        index++;
        command = input[index];
    }

    console.log(finalMessage);
}

hiddenMessage(["o","S","%","o","l","^","v","e","c","n","&","m","e","c","o","n","End"]);
