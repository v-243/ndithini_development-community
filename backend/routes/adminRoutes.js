const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Member management
router.get('/members', verifyToken, verifyAdmin, adminController.getAllMembers);
router.post('/members', verifyToken, verifyAdmin, adminController.createMember);
router.get('/members/search', verifyToken, verifyAdmin, adminController.searchMembers);
router.put('/members/:id/status', verifyToken, verifyAdmin, adminController.updateMemberStatus);
router.delete('/members/:id', verifyToken, verifyAdmin, adminController.deleteMember);

// Loan management
router.get('/loans', verifyToken, verifyAdmin, adminController.getAllLoanRequests);
router.put('/loans/:id/approve', verifyToken, verifyAdmin, adminController.approveLoan);
router.put('/loans/:id/reject', verifyToken, verifyAdmin, adminController.rejectLoan);

// Marketplace management
router.get('/marketplace', verifyToken, verifyAdmin, adminController.getAllMarketProducts);
router.put('/marketplace/:id/approve', verifyToken, verifyAdmin, adminController.approveMarketProduct);

// Dashboard
router.get('/stats', verifyToken, verifyAdmin, adminController.getDashboardStats);

module.exports = router;
