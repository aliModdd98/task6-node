const fs = require('fs');
const path = require('path');

const productsFile = path.join(__dirname, '../../products.json');

let products = [
    { id: 1, name: "Laptop", price: 999.99, category: "Electronics", description: "High-performance laptop for programming" },
    { id: 2, name: "Mouse", price: 29.99, category: "Electronics", description: "Wireless computer mouse" },
    { id: 3, name: "Keyboard", price: 79.99, category: "Electronics", description: "Mechanical gaming keyboard" }
];

// Save products to file
function saveProducts() {
    fs.writeFileSync(productsFile, JSON.stringify(products, null, 2));
}

class ProductModel {
    static getAll() {
        return products;
    }

    static getById(id) {
        return products.find(p => p.id === id);
    }

    static create(productData) {
        const newId = products.length ? products[products.length - 1].id + 1 : 1;
        const newProduct = { id: newId, ...productData };
        products.push(newProduct);
        saveProducts();
        return newProduct;
    }

    static update(id, updateData) {
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;
        products[index] = { ...products[index], ...updateData };
        saveProducts();
        return products[index];
    }

    static delete(id) {
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;
        const deleted = products.splice(index, 1)[0];
        saveProducts();
        return deleted;
    }
}

module.exports = ProductModel;
