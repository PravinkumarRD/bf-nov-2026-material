console.log('Advance Math Module Started!');

export default function advanceMathModuleMessage(): string {
    return "I am coming from Advance Math Module!";
}

export function square(num: number): number {
    return num * num;
}
function squareRoot(num: number): number {
    return Math.sqrt(num);
}
console.log('Advance Math Module Ended!');