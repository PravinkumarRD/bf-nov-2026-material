enum FoodMenu {
    INDIAN = 1,
    ITALIAN,
    AMERICAN,
    JAPANESE
}

let CustomerFoodChoice: FoodMenu = FoodMenu.AMERICAN;

switch (+CustomerFoodChoice) {
    case 1:
        console.log('Customer made Indian Food Choice!');
        break;
    case 2:
        console.log('Customer made Italian Food Choice!');
        break;
    case 3:
        console.log('Customer made American Food Choice!');
        break;
    case 4:
        console.log('Customer made Japanese Food Choice!');
        break;
    default:
        console.log("We don't serve this food!");
        break;
}