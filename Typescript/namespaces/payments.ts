namespace Payment {
    export namespace COD {
        export function makePayment(orderId: number, customerId: number, amount: number): string {
            return `Customer Id ${customerId} has paid Cash Amount of INR ${amount} for an Order Id - ${orderId} !`
        }
    }

    export namespace Wallet {
        export function makePayment(orderId: number, customerId: number, amount: number, walletName: string): string {
            return `Customer Id ${customerId} has paid Cash Amount of INR ${amount} for an Order Id - ${orderId} using wallet ${walletName}!`
        }
    }
}

console.log(Payment.COD.makePayment(2322,1000,1200));
console.log(Payment.Wallet.makePayment(2322,1000,1200,"PayTM"));
