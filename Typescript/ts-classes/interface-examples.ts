interface Physics {
    physicsMethod(): string;
}
interface Chemistry {
    chemistryMethod(): string;
}
interface Biology {
    biologyMethod(): string;
}

interface ScienceDivisions extends Physics, Chemistry, Biology {

}
class Science implements Physics, Chemistry, Biology, ScienceDivisions {
    biologyMethod(): string {
        throw new Error("Method not implemented.");
    }
    chemistryMethod(): string {
        throw new Error("Method not implemented.");
    }
    physicsMethod(): string {
        throw new Error("Method not implemented.");
    }
}


const physics: Physics = new Science();
const allDepts: ScienceDivisions = new Science();

interface Product {
    productId: number;
    productName: string;
    unitPrice: number;
    isBlackList?: boolean;
}

class BaseProduct{

}

class BajajProduct extends BaseProduct implements Product{
    productId: number;
    productName: string;
    unitPrice: number;
}

function printProduct(product:Product):void{

}

const MyProduct:Product={
    productId:2392,
    productName:'Samsung Note',
    unitPrice:120000
}