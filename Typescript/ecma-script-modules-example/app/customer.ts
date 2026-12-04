console.log('Customer Module Started!');

import BajajPerson from "./person";

export default class Customer extends BajajPerson {
//class Customer extends BajajPerson {
    constructor(fname: string, lname: string, city: string) {
        super(fname, lname, city);
        console.log('Customer Class Constructor Executed!');
    }
}

//Single Pattern
// export default new Customer("No Name","No Name","No City");

console.log('Customer Module Ended!');