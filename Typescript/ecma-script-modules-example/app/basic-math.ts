console.log('Basic Math Module Started!');

import advMathMessage, { square } from './advance-math';

export default function basicMathModuleMessage(): string {
    return "I am coming from Basic Math Module!";
}

function addition(num1: number, num2: number): number {
    return num1 + num2;
}
function subtraction(num1: number, num2: number): number {
    return num1 - num2;
}
function multiplication(num1: number, num2: number): number {
    return num1 * num2;
}
function division(num1: number, num2: number): number {
    return num1 / num2;
}


console.log(advMathMessage());
console.log(`Square of 67 is ${square(67)} !`);

export { addition, multiplication, subtraction, division, square }

console.log('Basic Math Module Ended!');