const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Member = require('../models/Member');

const authController = {
  register: async (req, res) => {
    try {
      const { name, email, password, phone, address } = req.body;

      // Validate input
      if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email, and password are required' });
      }

      // Check if member exists
      const existingMember = await Member.findByEmail(email);
      if (existingMember) {
        return res.status(409).json({ message: 'Email already registered' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create member
      const result = await Member.create({
        name,
        email,
        password: hashedPassword,
        phone,
        address
      });

      res.status(201).json({
        message: 'Member registered successfully',
        memberId: result.insertId
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Server error during registration' });
    }
  },

  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
      }

      // Find member
      const member = await Member.findByEmail(email);
      if (!member) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, member.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      // Determine user role - check if member is an admin
      // Admins are identified by having specific email or being in admin status
      const adminEmails = process.env.ADMIN_EMAILS ? process.env.ADMIN_EMAILS.split(',') : ['admin@ndithini.com'];
      const isAdmin = adminEmails.includes(email.toLowerCase()) || member.status === 'admin';
      const userRole = isAdmin ? 'admin' : 'member';

      // Generate JWT token
      const token = jwt.sign(
        { id: member.id, email: member.email, role: userRole },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        member: {
          id: member.id,
          name: member.name,
          email: member.email,
          mini_bank_balance: member.mini_bank_balance,
          member_shares: member.member_shares
        }
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Server error during login' });
    }
  },

  getMemberProfile: async (req, res) => {
    try {
      const member = await Member.findById(req.userId);
      if (!member) {
        return res.status(404).json({ message: 'Member not found' });
      }

      res.json({
        id: member.id,
        name: member.name,
        email: member.email,
        phone: member.phone,
        address: member.address,
        mini_bank_balance: member.mini_bank_balance,
        member_shares: member.member_shares,
        loan_limit: member.loan_limit,
        loan_status: member.loan_status,
        status: member.status
      });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = authController;
