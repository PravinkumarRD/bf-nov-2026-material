const Customer = {
    customerId: 2378,
    contactName: "Manish Sharma",
    city: "Delhi",
}

console.log(`Customer Id ${Customer.customerId}, Contact Name is 
        ${Customer.contactName}, City is ${Customer.city}!`);

function getCustomerInfo():string {
    return `Customer Id ${Customer.customerId}, Contact Name is 
        ${Customer.contactName}, City is ${Customer.city}!`;
}
console.log(getCustomerInfo());