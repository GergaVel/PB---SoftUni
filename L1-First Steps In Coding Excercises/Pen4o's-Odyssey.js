function helpPencho(a, b, c) {
if ((a + b > c) && (a + c > b) && (c + b > a)) {
    console.log(`The triangle of truth with sides ${a}, ${b} and ${c} has been validated. Pen4o, you may begin your journey!`);
} else {
    console.log(`The triangle of truth with sides ${a}, ${b} and ${c} is invalid. Pen4o, remains stuck!`);

}
}

helpPencho(3,4,5);
helpPencho(1,2,3);

/*

1. The goal is to check whether a triangle is valid based on its sides. I wrote a function to handle this problem using logical conditions.
2. A triangle is valid if the sum of any two sides is greater than the third side. For example: A + B > C, A + C > B, and B + C > A. If this is true for all three conditions, the triangle is valid.
3. I used the logical AND operator (`&&`) to check all three conditions at once. The `&&` ensures that all conditions must be true for the result to be valid.
4. I created a function named `isValidTriangle()` that takes three arguments (the sides of the triangle). The function returns `true` if the conditions are met, meaning it's a valid triangle, or `false` otherwise.
5. To display the result, I used a `console.log()` statement combined with a ternary operator. Based on whether the function returns `true` or `false`, it prints 'This is a valid triangle!' or 'This is not a valid triangle.
6. Interpolation is embedding variables directly in strings using backticks and `${}` (e.g., `This triangle is ${valid}`), while concatenation joins strings using the `+` operator (e.g., `'The triangle is ' + valid`). In my code, I didn't use interpolation or concatenation but instead used a ternary operator for conditional text output.
7. My function combines mathematical logic and user-friendly output by using logical conditions (`&&`) and the ternary operator to print a clear message.
*/