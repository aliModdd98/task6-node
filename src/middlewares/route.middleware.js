const ProductModel = require('./../models/products');

function validateProductExists(req, res, next) {
    const product = ProductModel.getById(parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found" });
    req.product = product; 
    next();
}

module.exports = { validateProductExists };
