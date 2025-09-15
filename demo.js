/*function concatenateData(firstName, lastName, age, town) {
let text = "You are " + firstName + " " + lastName + ", a " + age + "- years old person from " + town + ".";
    console.log(text);
}

concatenateData("Maria", "Ivanova", 20, "Sofia");*/

/* function concatenateData (firstName, lastName, age, town) {
    console.log(`You are ${firstName} ${lastName}, a ${age}-years old person from ${town}.`);
}

concatenateData("Maria", "Ivanova", 20, "Sofia"); 
-------------------------------------------------------------- */

function projectsCreation (name, amountOfProj) {
let projectTime = amountOfProj * 3;
console.log(`The architect ${name} will need ${projectTime} hours to complete ${amountOfProj} project/s.`); 
}

projectsCreation("George", 4);