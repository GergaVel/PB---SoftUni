/* 
Assignment Operators
+= addition assignment
-= subtraction assignment
*= multiplication assignment
/= division assignment

Arithmetic Operators
+ addition
- subtraction
* multiplication
/ division
% modulo (%10 = last number is at the end, %100=last 2 numbers are at the end, %1000 = last 3 numbers and so on...)

Comparison Operators - оператори за сравнение 
1. равенство по стойност == дори и ако е 5 == "5" равни по стойност (true)
    5 === "5" равни пи стойност, но не и по тип (false)
2. != е по същия начин както горе (!===)

 Logical Operators
 &&	and	
||	or	
!	not

 -------------------------------------------------------------- */
 
 /* Проверки || conditional statements ||  if - else statements 
   if (this is true) {
   do this....
   }

   example: if (the weather is goed (имаш някаква let = weather преди това или е параметър)) {
   принтирай нещо си
} - ако резултата в () е false, кода в {} няма да се изпълни 

*/
function demo (weather) {
    if (weather == "sunny") {
        console.log("The weather is sunny!");
    }
}

demo("sunny"); 
demo ("rainy"); // nothing got printed because the excecution stopped already 
/*at the () and didn't go further to the {} - that's why later we add an else statement! 
to do something else in case the first statement is not true - see 01-excellent */

/*Хубаво е да кращавая функциите с глагол ако проверяват нещо. Наприер: excelentGrade could be isExcelent 
/защото задавая въпрос: аргумента на функцията/входа () прави ли онова, отговаря ли на ононва което питам 
в () на if?

adding else (in case the first if is false)

if (the weather is goed (имаш някаква let = weather преди това или е параметър)) {
   принтирай нещо си
} else {
 принтирай друго нещо си ако предното не е вярно
} */

 function demo (weather) {
    if (weather == "sunny") { //false
        console.log("Bring your hat!");
    } else { //true
        console.log("Bring your jacket!");
    }
}

demo("sunny"); 
demo ("rainy");

/* ако забравиш {} при if или else - само първия ред ще се изпълни. 
Също така НЕ можеш да добавяш нищо друго между двете (като например променлива - нея можеш да я добавиш в 
самияя if, но не между двете) if and else  са свързани!

------------------------------------------------------------------------------- */
/* Закръгляне на числа || Rounding numbers

let up = Math.ceil(23.45)  // ceiling, rounding up = 24
example:
*/
let number = 23,45; // ако числото е кръгло, няма да стане нищо
console.log(Math.ceil(number)); // 24
/*
let down = Math.floor(78.50); // rounding down = 78
let chop = Math.trunc(45.67); // chops everything after the comma = 45 
разликате между .floor && .trunk = когато числото е негативно, ще даде различен резултат.
example:
*/
let number = -10.5;
console.log(Math.floor(number)); // 11 because floor is higher (представи си, че числото е под земята)
console.log(Math.trunk(number)); // 10 because the .50 is chopped away

/*
.toFixed(x): ако числото е много дълго, закръгля с определен брой символи след десетичната точка.
console.log(number.toFixed(2)); */

//debugging: https://softuni.bg/trainings/resources/video/114204/%D0%B4%D0%B5%D0%B1%D1%8A%D0%B3%D0%B2%D0%B0%D0%BD%D0%B5-7-%D0%BC%D0%B8%D0%BD-programming-basics-with-javascript-april-2025/5004
 
 

