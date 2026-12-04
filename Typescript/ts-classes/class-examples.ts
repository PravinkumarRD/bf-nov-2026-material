//How to write class in Typescript?
// class Person {
//     firstName: string;
//     lastName: string;
//     city: string;
//     getPersonInfo(): string {
//         return `Person ${this.firstName} ${this.lastName} lives in city ${this.city}!`;
//     }
// }
// class Person {
//     constructor(fname?: string, lname?: string, city?: string) {
//         this.firstName = fname;
//         this.lastName = lname;
//         this.city = city;
//     }
//     firstName: string | undefined;
//     lastName: string | undefined;
//     city: string | undefined;
//     getPersonInfo(): string {
//         return `Person ${this.firstName} ${this.lastName} lives in city ${this.city}!`;
//     }
// }

//Constructor Properties Syntax
abstract class Person {
    constructor(public firstName?: string, public lastName?: string, public city?: string) {
        console.log('Person Class Constructor Executed!');
    }
    protected _socialId: number;
    private _address: string;
    get address(): string {
        console.log('Address Getter is Executed!');
        return this._address;
    }
    set address(value: string) {
        console.log('Address Setter is Executed!');
        this._address = value;
    }
    getPersonInfo(): string {
        return `Person ${this.firstName} ${this.lastName} lives in city ${this.city}!`;
    }
    abstract changeAddress(oldAddress: string, newAddress: string): boolean;
}

//IS-A Relationship
class Customer extends Person {
    constructor() {
        super();
        console.log('Customer Class Constructor Executed!');
    }
    changeAddress(oldAddress: string, newAddress: string): boolean {
        throw new Error("Method not implemented.");
    }
    customerId: number;
}
//const person: Person = new Person("Manish", "Sharma", "Delhi");
const customer: Customer = new Customer();
customer.address = "Mooncity, A8/404";
customer.firstName = "Alisha";
customer.lastName = "C.";
customer.city = "Mumbai";
console.log(customer.getPersonInfo());
console.log(customer.address);
console.log(typeof (Person));

class Counter {
    static Count: number = 1;
    static incrementCounter(): number {
        return this.Count++;
    }
}

console.log(Counter.incrementCounter());
console.log(Counter.incrementCounter());
console.log(Counter.incrementCounter());

const counter: Counter = new Counter();

class Parent{

}
class Child extends Parent{

}
class GrandChild extends Child{

}