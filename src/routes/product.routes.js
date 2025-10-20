const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product.controller');
const { validateProductExists } = require('../middlewares/route.middleware');

router.get('/', ProductController.getAll);
router.get('/export/json', ProductController.exportJSON);
router.get('/:id', validateProductExists, ProductController.getById);
router.post('/', ProductController.create);
router.put('/:id', validateProductExists, ProductController.update);
router.delete('/:id', validateProductExists, ProductController.delete);

module.exports = router;
