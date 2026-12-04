console.log('Main Module Started!');

// import basicMathMessage, { addition, division, multiplication, subtraction } from "./app/basic-math";

import basicMathMessage, * as BajajMath from "./app/basic-math";

import Customer from './app/customer';
import PrimeCustomer from './app/customer';

console.log(basicMathMessage());
console.log(`Addition - ${BajajMath.addition(100, 200)}`);
console.log(`Subtraction - ${BajajMath.subtraction(500, 200)}`);
console.log(`Multiplication - ${BajajMath.multiplication(10, 450)}`);
console.log(`Division - ${BajajMath.division(1000, 200)}`);
console.log(`Square from Main ${BajajMath.square(120)}`);

const c1 = new Customer("Pravinkumar", "R. D.", "Pune");
console.log(c1.getPersonInfo());

const c2 = new Customer("Alisha", "C.", "Mumbai");
console.log(c2.getPersonInfo());

const c3 = new PrimeCustomer("Manish", "Sharma", "Delhi");
console.log(c3.getPersonInfo());
console.log('Main Module Ended!');