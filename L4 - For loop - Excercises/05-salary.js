function salary(input) {
    let openTabs = input[0];  
    let salary = input[1];  

    for (let i = 2; i < input.length; i++) {
        let websiteName = input[i];  

        if (websiteName === "Facebook") {
            salary -= 150;
        } else if (websiteName === "Instagram") {
            salary -= 100;
        } else if (websiteName === "Reddit") {
            salary -= 50;
        }

        if (salary <= 0) {
            console.log("You have lost your salary.");
            break; 
        }
    }

    console.log(Math.floor(salary)); 
}


salary([10, 750, "Facebook", "Dev.bg", "Instagram", "Facebook", "Reddit", "Facebook", "Facebook"]); 
salary([3, 500, "Github.com", "Stackoverflow.com", "softuni.bg"]);