const Member = require('../models/Member');
const LoanRequest = require('../models/LoanRequest');
const MarketplaceProduct = require('../models/MarketplaceProduct');
const CommunityUpdate = require('../models/CommunityUpdate');

const adminController = {
  // Member Management
  getAllMembers: async (req, res) => {
    try {
      const members = await Member.getAll();
      res.json(members);
    } catch (error) {
      console.error('Get members error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  createMember: async (req, res) => {
    try {
      const { bookcardnumber, idnumber, name, email, phone, status } = req.body;
      console.log('Create member request:', { bookcardnumber, idnumber, name, email, phone, status });

      // Validate required fields
      if (!bookcardnumber || !idnumber || !name || !email) {
        return res.status(400).json({ message: 'Book ID, ID Number, Name, and Email are required' });
      }

      // Check if member already exists by email
      const existingMember = await Member.findByEmail(email);
      if (existingMember) {
        return res.status(400).json({ message: 'Member with this email already exists' });
      }

      // Check if book card number already exists
      const existingBookCard = await Member.findById(bookcardnumber);
      if (existingBookCard) {
        return res.status(400).json({ message: 'Member with this Book ID already exists' });
      }

      // Create new member
      await Member.create({
        bookcardnumber,
        idnumber,
        name,
        email,
        phone: phone || null,
        status: status || 'Active',
        password: 'default123'
      });

      // Fetch the created member to return complete data
      const newMember = await Member.findById(bookcardnumber);

      res.status(201).json({ 
        message: 'Member created successfully',
        member: newMember 
      });
    } catch (error) {
      console.error('Create member error:', error.message);
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  searchMembers: async (req, res) => {
    try {
      const { q } = req.query;
      console.log('Search request received with query:', q);

      if (!q || q.trim() === '') {
        const members = await Member.getAll();
        console.log('Returning all members:', members.length);
        return res.json(members);
      }

      const members = await Member.search(q);
      console.log('Search results found:', members.length);
      res.json(members);
    } catch (error) {
      console.error('Search members error:', error);
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  },

  updateMemberStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const member = await Member.findById(id);
      if (!member) {
        return res.status(404).json({ message: 'Member not found' });
      }

      await Member.update(id, { status });
      res.json({ message: 'Member status updated' });
    } catch (error) {
      console.error('Update member error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  deleteMember: async (req, res) => {
    try {
      const { id } = req.params;
      const member = await Member.findById(id);
      if (!member) {
        return res.status(404).json({ message: 'Member not found' });
      }

      await Member.delete(id);
      res.json({ message: 'Member deleted successfully' });
    } catch (error) {
      console.error('Delete member error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  // Loan Management
  getAllLoanRequests: async (req, res) => {
    try {
      const { status } = req.query;
      const filters = status ? { status } : {};
      const loans = await LoanRequest.getAll(filters);
      res.json(loans);
    } catch (error) {
      console.error('Get loans error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  approveLoan: async (req, res) => {
    try {
      const { id } = req.params;
      const loan = await LoanRequest.findById(id);
      if (!loan) {
        return res.status(404).json({ message: 'Loan not found' });
      }

      await LoanRequest.updateStatus(id, 'Approved');
      res.json({ message: 'Loan approved successfully' });
    } catch (error) {
      console.error('Approve loan error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  rejectLoan: async (req, res) => {
    try {
      const { id } = req.params;
      const loan = await LoanRequest.findById(id);
      if (!loan) {
        return res.status(404).json({ message: 'Loan not found' });
      }

      await LoanRequest.updateStatus(id, 'Rejected');
      res.json({ message: 'Loan rejected' });
    } catch (error) {
      console.error('Reject loan error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  // Marketplace Management
  approveMarketProduct: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await MarketplaceProduct.findById(id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      await MarketplaceProduct.update(id, { status: 'Active' });
      res.json({ message: 'Product approved' });
    } catch (error) {
      console.error('Approve product error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  getAllMarketProducts: async (req, res) => {
    try {
      const query = `SELECT * FROM marketplace_products ORDER BY created_at DESC`;
      const [products] = await require('../config/database').execute(query);
      res.json(products);
    } catch (error) {
      console.error('Get market products error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  // Dashboard Statistics
  getDashboardStats: async (req, res) => {
    try {
      const pool = require('../config/database');
      
      const [memberStats] = await pool.execute('SELECT COUNT(*) as total FROM members');
      const [activeMembers] = await pool.execute('SELECT COUNT(*) as total FROM members WHERE status = "Active"');
      const [productStats] = await pool.execute('SELECT COUNT(*) as total FROM marketplace_products WHERE status = "Active"');
      const [loanStats] = await pool.execute('SELECT COUNT(*) as pending FROM loan_requests WHERE loan_status = "Pending"');

      res.json({
        total_members: memberStats[0]?.total || 0,
        active_members: activeMembers[0]?.total || 0,
        active_products: productStats[0]?.total || 0,
        pending_loans: loanStats[0]?.pending || 0
      });
    } catch (error) {
      console.error('Dashboard stats error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = adminController;
