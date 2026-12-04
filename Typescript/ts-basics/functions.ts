//Function Parameters are compulsory

/*function addition(a: number, b: number): number {
    return a + b;
}
// function addition(a: number, b: number, c: number): number {
//     return a + b + c;
// }

console.log(addition(100,200));
*/
// function salesNetProfit(cogs: number, expense: number, actualSales: number, gstPercent: number): number {
//     let gstAmount = (actualSales * gstPercent) / 100;
//     return actualSales - (cogs + expense + gstAmount);
// }

//Default Parameters - They can appear anywhere in the parameters list
// function salesNetProfit(cogs: number, expense: number=18000, actualSales: number, gstPercent: number = 0): number {
//     let gstAmount = (actualSales * gstPercent) / 100;
//     return actualSales - (cogs + expense + gstAmount);
// }

//Optional Parameters - 
function salesNetProfit(cogs: number, expense: number = 18000, actualSales: number, gstPercent?: number): number {
    gstPercent = gstPercent ?? 0;
    let gstAmount = (actualSales * gstPercent) / 100;
    return actualSales - (cogs + expense + gstAmount);
}
console.log(`Bajaj Sales Net Profit is INR ${salesNetProfit(12000, 13000, 150000, 18)} /-`);
console.log(`Bajaj Sales Net Profit is INR ${salesNetProfit(12000, 13000, 150000)} /-`);
console.log(`Bajaj Sales Net Profit is INR ${salesNetProfit(12000, undefined, 150000)} /-`);

//REST Parameter - Packs the comma separated values into an array. There can be only one rest parameter and it must be the last parameter in the function parameter list

function printBajajOffices(country: string, ...cities: string[]): void {
    console.log(`In Country - ${country} - `);
    for (const city of cities) {
        console.log(`Bajaj Office is in ${city} !`);
    }
}

const usaOffices: string[] = ["New York", "Chicago", "Los Angeles", "Houston", "San Francisco"];

printBajajOffices("India", "Bangalore", "Chennai", "Hyderabad", "Pune");
//SPREAD Operator - Unpacks the array into comma separated values. It can be used in function calls, array literals and object literals
printBajajOffices("USA", ...usaOffices);

//SPREAD Operator with Objects
const PizzaOrder = {
    orderId: 2738,
    orderDate: new Date(),
    orderAmount: 1200,
    orderStatus: "Order Placed"
};
const PizzaInOven = {
    ...PizzaOrder,
    orderStatus: "In Oven! Pizza is getting baked!"
}
const PizzaOutForDelivery = {
    ...PizzaInOven,
    orderStatus: "Pizza is on the way!"
}

console.log(PizzaOrder);
console.log(PizzaInOven);
console.log(PizzaOutForDelivery);