let inventory= [
    {
        sku: "sku-00001",
        name: "Poop",
        price: 200.99,
        stock: 155
    },
    {
        sku: "sku-00002",
        name: "Pizzle Stick",
        price: 47.65,
        stock: 155
    },
    {
        sku: "sku-00003",
        name: "Dingle Berries",
        price: 12.99,
        stock: 1200
    },
    {
        sku: "sku-00004",
        name: "Broken Laptop",
        price: 0.99,
        stock: 1
    }];

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});

console.log(" ")

inventory.push({
    sku: "sku-00005",
    name: "Air",
    price: 2.99,
    stock: 100
});

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});

let popped_inventory= inventory.pop();
console.log(" ");
console.log(popped_inventory);

inventory[2[2]]= 18.99;
inventory[1][3]= 1300;

console.log(" ")

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});