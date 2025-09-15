/* My version:

function personalTitles(age, gender) {
if(age >= 16) {
    if(gender === "m") {
        console.log("Mr.");
    } else {
        console.log("Ms.");        
    }
} else if (age < 16) {
    if(gender === "m") {
        console.log("Master");        
    } else { 
        console.log("Miss");
        
    }
}
}

personalTitles (12, "f"); */

//Alex's version

function personalTitles(age, gender) {
    switch (gender) {
    case "m":
        if (age >= 16) {
            console.log("Mr");
        } else {
            console.log("Master");
        }
        break;
    

        case "f":
            if (age >= 16) {
                console.log("Ms.");                
            } else {
                console.log("Miss.");
            }
            break;

    }
    }

    personalTitles(12, "f");