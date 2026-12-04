const Offices: string[] = ["Bangalore", "Chennai", "Hyderabad", "Pune"];

for (let i = 0; i < Offices.length; i++) {
    if (Offices[i] === "Hyderabad") break;
    console.log(`Bajaj Office is in ${Offices[i]} !`)
}
console.log('');
Offices.forEach(function (office) {
    if (office === "Hyderabad") return;
    console.log(`Bajaj Auto Office is in ${office} !`)
});
console.log('');

// Iterator based for-of loop
for (const office of Offices) {
    if (office === "Hyderabad") break;
    console.log(`Bajaj Loan Office is in ${office} !`)
}

console.log('Internal Working of for-of Loop!');

let item = Offices[Symbol.iterator]();
console.log(item.next());
console.log(item.next());
console.log(item.next());
console.log(item.next());
console.log(item.next());