//my solution

function endingOnSeven() {
    for(let i = 7; i <= 1000; i += 10) {
        console.log(i);
    }
}

endingOnSeven();


// given solution

function endingOnSeven () {
    for(let i = 7; i <= 997; i++ ){
        if(i % 10 === 7) {
            console.log(i);
            
        }
    }
}

endingOnSeven ();