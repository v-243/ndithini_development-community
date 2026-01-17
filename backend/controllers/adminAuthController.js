const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const adminAuthController = {
  // Register a new admin
  registerAdmin: async (req, res) => {
    try {
      const { 
        first_name, 
        last_name, 
        email, 
        id_number, 
        occupation, 
        phone_number, 
        password, 
        confirmPassword,
        role 
      } = req.body;

      // Validate required fields
      if (!first_name || !last_name || !email || !id_number || !password || !confirmPassword) {
        return res.status(400).json({ 
          message: 'First name, last name, email, ID number, password, and confirm password are required' 
        });
      }

      // Validate password confirmation
      if (password !== confirmPassword) {
        return res.status(400).json({ 
          message: 'Passwords do not match' 
        });
      }

      // Validate password strength
      if (password.length < 6) {
        return res.status(400).json({ 
          message: 'Password must be at least 6 characters long' 
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ 
          message: 'Invalid email format' 
        });
      }

      // Check if email already exists
      const existingEmail = await Admin.emailExists(email);
      if (existingEmail) {
        return res.status(409).json({ 
          message: 'Email already registered' 
        });
      }

      // Check if ID number already exists
      const existingIdNumber = await Admin.idNumberExists(id_number);
      if (existingIdNumber) {
        return res.status(409).json({ 
          message: 'ID number already registered' 
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create admin
      const result = await Admin.create({
        first_name,
        last_name,
        email,
        id_number,
        occupation,
        phone_number,
        password: hashedPassword,
        role: role || 'admin'
      });

      res.status(201).json({
        message: 'Admin account created successfully',
        adminId: result.insertId
      });
    } catch (error) {
      console.error('Admin registration error:', error);
      res.status(500).json({ 
        message: 'Server error during admin registration',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Admin login
  loginAdmin: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ 
          message: 'Email and password are required' 
        });
      }

      // Find admin by email
      const admin = await Admin.findByEmail(email);
      if (!admin) {
        return res.status(401).json({ 
          message: 'Invalid email or password' 
        });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, admin.password);
      if (!isPasswordValid) {
        return res.status(401).json({ 
          message: 'Invalid email or password' 
        });
      }

      // Update last login
      await Admin.updateLastLogin(admin.id);

      // Generate JWT token
      const token = jwt.sign(
        { 
          id: admin.id, 
          email: admin.email, 
          role: admin.role,
          type: 'admin'
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Login successful',
        token,
        admin: {
          id: admin.id,
          first_name: admin.first_name,
          last_name: admin.last_name,
          email: admin.email,
          role: admin.role,
          occupation: admin.occupation,
          phone_number: admin.phone_number
        }
      });
    } catch (error) {
      console.error('Admin login error:', error);
      res.status(500).json({ 
        message: 'Server error during admin login',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Get admin profile
  getAdminProfile: async (req, res) => {
    try {
      const adminId = req.userId;
      const admin = await Admin.findById(adminId);

      if (!admin) {
        return res.status(404).json({ 
          message: 'Admin not found' 
        });
      }

      res.json({
        id: admin.id,
        first_name: admin.first_name,
        last_name: admin.last_name,
        email: admin.email,
        id_number: admin.id_number,
        occupation: admin.occupation,
        phone_number: admin.phone_number,
        role: admin.role,
        status: admin.status,
        last_login: admin.last_login,
        created_at: admin.created_at
      });
    } catch (error) {
      console.error('Get admin profile error:', error);
      res.status(500).json({ 
        message: 'Server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Update admin profile
  updateAdminProfile: async (req, res) => {
    try {
      const adminId = req.userId;
      const { first_name, last_name, occupation, phone_number } = req.body;

      if (!first_name || !last_name) {
        return res.status(400).json({ 
          message: 'First name and last name are required' 
        });
      }

      const updateData = {
        first_name,
        last_name,
        occupation,
        phone_number
      };

      await Admin.update(adminId, updateData);

      res.json({
        message: 'Admin profile updated successfully'
      });
    } catch (error) {
      console.error('Update admin profile error:', error);
      res.status(500).json({ 
        message: 'Server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  // Get all admins (super admin only)
  getAllAdmins: async (req, res) => {
    try {
      const admins = await Admin.getAll();
      res.json(admins);
    } catch (error) {
      console.error('Get all admins error:', error);
      res.status(500).json({ 
        message: 'Server error',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
};

module.exports = adminAuthController;
