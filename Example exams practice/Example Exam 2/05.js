function bestMovie(input) {

    let moviesCount = Number(input[0]);
    let lowest = Infinity;
    let lowestName = "";
    let highest = -Infinity;
    let highestName = "";
    let average = 0;
    let totalRating = 0;

    for (let i = 1; i < moviesCount * 2 + 1; i += 2) {
        let currentMovie = input[i];
        let curMovieRating = Number(input[i + 1]);

        totalRating += curMovieRating;

        if (curMovieRating > highest) {
            highest = curMovieRating;
            highestName = currentMovie;

        } else if (curMovieRating < lowest) {
            lowest = curMovieRating;
            lowestName = currentMovie;
        }

        average = totalRating / moviesCount;

    }

    console.log(`${highestName} is with highest rating: ${highest.toFixed(1)}`);
    console.log(`${lowestName} is with lowest rating: ${lowest.toFixed(1)}`);
    console.log(`Average rating: ${average.toFixed(1)}`);  
    
}

bestMovie(["5", "A Star is Born", "7.8", "Creed 2", "7.3", "Mary Poppins", "7.2", "Vice", "7.2", "Captain Marvel", "7.1"]);

