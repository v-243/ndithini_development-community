const express = require('express');
const router = express.Router();
const marketplaceController = require('../controllers/marketplaceController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/products', marketplaceController.getAllProducts);
router.get('/products/:id', marketplaceController.getProductById);
router.get('/categories', marketplaceController.getCategories);

// Protected routes
router.post('/products', verifyToken, upload.single('image'), marketplaceController.createProduct);
router.put('/products/:id', verifyToken, upload.single('image'), marketplaceController.updateProduct);
router.delete('/products/:id', verifyToken, marketplaceController.deleteProduct);

module.exports = router;
