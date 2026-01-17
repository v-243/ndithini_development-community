const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const { verifyToken } = require('../middleware/auth');

// Protected routes
router.post('/', verifyToken, loanController.createLoanRequest);
router.get('/', verifyToken, loanController.getMemberLoans);
router.get('/:id', verifyToken, loanController.getLoanById);

module.exports = router;
