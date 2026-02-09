let inventory = [
    {  
    sku: "SKU1001",
    name: "Product A",
    price: 50,
    stock: 20
    },
    {
    sku: "SKU1002",
    name: "Product B",
    price: 75,
    stock: 15
    },
    {
    sku: "SKU1003",
    name: "Product C",
    price: 100,
    stock: 10
    },
    {
    sku: "SKU1004",
    name: "Product D",
    price: 150,
    stock: 5
    }
];

inventory.forEach(product => {
    console.log(`SKU: ${product.sku}, Name: ${product.name}, Price: $${product.price}, Stock: ${product.stock}`);
});

inventory.push({
    sku: "SKU1005",
    name: "Product E",
    price: 200,
    stock: 8
});

const removedItem = inventory.pop();
console.log(`Removed item: ${removedItem.sku} | ${removedItem.name}`);
console.log("Updated Inventory:");


let productToUpdate = inventory.find(product => product.sku === "SKU1002");
if (productToUpdate) {
    inventory = inventory.map(product => {
        if (product.sku === "SKU1002") {
            return { ...product, price: 65 }; // Update price to 65
        }
        return product;
    });
}

productToUpdate = inventory.find(product => product.sku === "SKU1003");
if (productToUpdate) {
    inventory = inventory.map(product => {
        if (product.sku === "SKU1003") {
            return { ...product, stock: 12 }; // Update stock to 12
        }
        return product;
    });
}

let orders = [
    {
        orderId: "ORD001",
        items: [
            { sku: "SKU1001", qty: 2 },
            { sku: "SKU1002", qty: 1 }
        ]
    },
    {
        orderId: "ORD002",
        items: [
            { sku: "SKU1003", qty: 3 },
            { sku: "SKU1004", qty: 1 }
        ]
    }
];

orders.forEach(order => {
    const result = processOrder(order);
    console.log(`Order ${order.orderId}: ${result}`);
});


function processOrder(order) {
    let total = 0;
    for (let item of order.items) {
        let product = inventory.find(p => p.sku === item.sku);
        if (!product || product.stock < item.qty) {
            return `Insufficient stock for SKU: ${item.sku}`;
        }
        total += product.price * item.qty;
        product.stock -= item.qty;
    }
    return total;
}


const totalInventoryValue = inventory.reduce((sum, product) => {
    return sum + (product.price * product.stock);
}, 0);
console.log("Total Inventory Value: $" + totalInventoryValue);

const lowStockItems = inventory.filter(product => product.stock <= 5);
console.log("Low Stock Items:");
lowStockItems.forEach(item => {
    console.log(`SKU: ${item.sku}, Name: ${item.name}, Stock: ${item.stock}`);
});

const priceList = inventory.map(product => `${product.sku} — $${product.price}`);
console.log("Price List:");
console.log(priceList);
