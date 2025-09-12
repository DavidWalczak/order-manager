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

inventory[2].price= 18.99;
inventory[3].stock= 2;

console.log(" ")

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});

console.log(" ")

let orders= [
    {
        orderID: "Gumbo Dads Order",
        items: [{sku: "sku-00001", quantity: 5}, 
            {sku: "sku-00003", quantity: 20}, 
            {sku: "sku-00004", quantity: 8}],
    },   

    {
        orderID: "Gumbo Sons Order",
        items: [{sku: "sku-00002", quantity: 20}],

    },  
  
    {
        orderID: "Gumbo Moms Order",
        items: [{sku: "sku-00003", quantity: 900}, 
            {sku: "sku-00004", quantity: 10}],

    },

];

function processOrder(orders) {
    let total = 0;
    let tempChanges = [];

    for(let item of orders.items) {
        let product = inventory.find(p => p.sku === item.sku);
        if (!product) {
            return `Order: ${orders.orderID} failed: SKU ${item.sku} not found.`;
        }
        if (product.stock < item.quantity) {
            return `Order: ${orders.orderID} failed: Not enough stock for ${product.name}. Requested: ${item.quantity}, Available: ${product.stock}`;
        }
        tempChanges.push({product, quantity: item.quantity});
        total += product.price * item.quantity;
    }

    for(let change of tempChanges){
        change.product.stock -= change.quantity
    }

    return `Order ${orders.orderID} processed. Total: $${total.toFixed(2)}`;
}

orders.forEach(order => {
    const result = processOrder(order);
    console.log(result);
});

console.log(" ")

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});

console.log(" ")

const totalInventoryValue = inventory.reduce((acc,item) => {
    return acc + (item.price*item.stock)
}, 0);

console.log(`Total Inventory Value: $${totalInventoryValue.toFixed(2)}`)

const lowStockItem = inventory.filter(item => item.stock <= 5);

console.log("Low Stock Items (<5 units): ")
lowStockItem.forEach(item => {
console.log(`${item.name} (SKU: ${item.sku}) - Stock: ${item.stock}`);
});

const priceList= inventory.map(item => `${item.sku} - $${item.price.toFixed(2)}`);

console.log("Price List: ")
console.log(priceList.join(", \n"))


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

inventory[2].price= 18.99;
inventory[3].stock= 2;

console.log(" ")

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});

console.log(" ")

let orders= [
    {
        orderID: "Gumbo Dads Order",
        items: [{sku: "sku-00001", quantity: 5}, 
            {sku: "sku-00003", quantity: 20}, 
            {sku: "sku-00004", quantity: 8}],
    },   

    {
        orderID: "Gumbo Sons Order",
        items: [{sku: "sku-00002", quantity: 20}],

    },  
  
    {
        orderID: "Gumbo Moms Order",
        items: [{sku: "sku-00003", quantity: 900}, 
            {sku: "sku-00004", quantity: 10}],

    },

];

function processOrder(orders) {
    let total = 0;
    let tempChanges = [];

    for(let item of orders.items) {
        let product = inventory.find(p => p.sku === item.sku);
        if (!product) {
            return `Order: ${orders.orderID} failed: SKU ${item.sku} not found.`;
        }
        if (product.stock < item.quantity) {
            return `Order: ${orders.orderID} failed: Not enough stock for ${product.name}. Requested: ${item.quantity}, Available: ${product.stock}`;
        }
        tempChanges.push({product, quantity: item.quantity});
        total += product.price * item.quantity;
    }

    for(let change of tempChanges){
        change.product.stock -= change.quantity
    }

    return `Order ${orders.orderID} processed. Total: $${total.toFixed(2)}`;
}

orders.forEach(order => {
    const result = processOrder(order);
    console.log(result);
});

console.log(" ")

inventory.forEach(product => {
    console.log(product.sku, " | ", product.name, " | ", product.price," | ", product.stock)
});

console.log(" ")

const totalInventoryValue = inventory.reduce((acc,item) => {
    return acc + (item.price*item.stock)
}, 0);

console.log(`Total Inventory Value: $${totalInventoryValue.toFixed(2)}`)

const lowStockItem = inventory.filter(item => item.stock <= 5);

console.log("Low Stock Items (<5 units): ")
lowStockItem.forEach(item => {
console.log(`${item.name} (SKU: ${item.sku}) - Stock: ${item.stock}`);
});

const priceList= inventory.map(item => `${item.sku} - $${item.price.toFixed(2)}`);

console.log("Price List: ")
console.log(priceList.join(", \n"))


