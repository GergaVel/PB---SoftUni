function characterSequence(text) {
    for(let i = 0; i <= (text.length -1); i++){
        console.log(text[i]);        
    }
}

characterSequence('ice cream');

/* shorter version:

function characterSequence(text) {
    for(let i = 0; i < text.length; i++){
        console.log(text[i]);        
    }
}

characterSequence('ice cream');    
*/

/* more interesting: 

let text = 'SoftUni';
 - we will use this one more
console.log(text[4]); - does not work with all browsers, if there is non existing element, returns undefined
console.log(charAt(4)); -  works with older browsers, non valid element, returns empty string

*/
