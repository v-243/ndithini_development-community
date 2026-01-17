const express = require('express');
const router = express.Router();
const adminAuthController = require('../controllers/adminAuthController');
const { verifyToken, verifyAdmin, verifySuperAdmin } = require('../middleware/auth');

// Public routes
router.post('/login', adminAuthController.loginAdmin);
router.post('/register', adminAuthController.registerAdmin);

// Protected routes - require admin token
router.get('/profile', verifyToken, verifyAdmin, adminAuthController.getAdminProfile);
router.put('/profile', verifyToken, verifyAdmin, adminAuthController.updateAdminProfile);

// Super admin only routes
router.get('/admins', verifyToken, verifySuperAdmin, adminAuthController.getAllAdmins);

module.exports = router;
