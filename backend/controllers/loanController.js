const LoanRequest = require('../models/LoanRequest');
const Member = require('../models/Member');

const loanController = {
  createLoanRequest: async (req, res) => {
    try {
      const { amount, purpose, interest_rate, repayment_period } = req.body;

      if (!amount || amount <= 0) {
        return res.status(400).json({ message: 'Valid loan amount is required' });
      }

      // Check member's loan limit
      const member = await Member.findById(req.userId);
      if (amount > member.loan_limit) {
        return res.status(400).json({ 
          message: `Loan amount exceeds your limit of KSh ${member.loan_limit}` 
        });
      }

      const result = await LoanRequest.create({
        member_id: req.userId,
        amount,
        purpose,
        interest_rate: interest_rate || 3.5,
        repayment_period: repayment_period || 12
      });

      res.status(201).json({
        message: 'Loan request submitted',
        loanId: result.insertId
      });
    } catch (error) {
      console.error('Create loan error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  getMemberLoans: async (req, res) => {
    try {
      const loans = await LoanRequest.getByMemberId(req.userId);
      res.json(loans);
    } catch (error) {
      console.error('Get member loans error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  getLoanById: async (req, res) => {
    try {
      const loan = await LoanRequest.findById(req.params.id);
      if (!loan) {
        return res.status(404).json({ message: 'Loan not found' });
      }

      // Check authorization
      if (loan.member_id !== req.userId && req.userRole !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      res.json(loan);
    } catch (error) {
      console.error('Get loan error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = loanController;
