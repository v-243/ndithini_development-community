const express = require('express');
const router = express.Router();
const updateController = require('../controllers/updateController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', updateController.getAllUpdates);
router.get('/:id', updateController.getUpdateById);

// Protected routes
router.post('/', verifyToken, verifyAdmin, upload.single('image'), updateController.createUpdate);
router.put('/:id', verifyToken, verifyAdmin, upload.single('image'), updateController.updateUpdate);
router.delete('/:id', verifyToken, verifyAdmin, updateController.deleteUpdate);

module.exports = router;
