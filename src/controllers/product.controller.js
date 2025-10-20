const ProductModel = require('./../models/products');
const { exportToJson } = require('../utils/fileUtils');

class ProductController {
    static getAll(req, res) {
        const products = ProductModel.getAll();
        res.status(200).json(products);
    }

    static getById(req, res) {
        res.status(200).json(req.product);
    }

    static create(req, res) {
        const newProduct = ProductModel.create(req.body);
        res.status(201).json(newProduct);
    }

    static update(req, res) {
        const updatedProduct = ProductModel.update(req.product.id, req.body);
        res.status(200).json(updatedProduct);
    }

    static delete(req, res) {
        ProductModel.delete(req.product.id);
        res.status(200).json({ message: "Product deleted successfully" });
    }

    static exportJSON(req, res) {
        const filePath = exportToJson(ProductModel.getAll());
        res.download(filePath);
    }
}

module.exports = ProductController;
