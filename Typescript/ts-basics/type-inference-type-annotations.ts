//Type Inference - Typescript will automatically choose the type of the variable upon initialization and retain that type throuhout the program.
let x = "100";
x = "Pravinkumar";
// x = true;


//Type Annotations - We can explicitly specify the type of the variable using type annotations.
let y: number | boolean = 1000;
y = 100;
y = true;
//y = [];

function addition(a: number, b: number): number {
    return a + b;
}
function hrMessage(message: string): void {
    console.log(message);
}