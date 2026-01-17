/*
  Seed script to create a super-admin in the `admins` table.
  Usage: from backend folder run `node scripts/seedAdmin.js`

  The script reads credentials from environment variables if provided:
    SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD, SEED_ADMIN_FIRST, SEED_ADMIN_LAST, SEED_ADMIN_ID

  If not provided it will create an admin with default credentials (change these before using in production).
*/

const bcrypt = require('bcryptjs');
require('dotenv').config();
const Admin = require('../models/Admin');

async function seed() {
  try {
    const email = process.env.SEED_ADMIN_EMAIL || 'admin@ndithini.com';
    const password = process.env.SEED_ADMIN_PASSWORD || 'Admin@123';
    const first = process.env.SEED_ADMIN_FIRST || 'System';
    const last = process.env.SEED_ADMIN_LAST || 'Admin';
    const idNumber = process.env.SEED_ADMIN_ID || 'ADMIN-001';

    // Check if admin exists
    const existing = await Admin.findByEmail(email);
    if (existing) {
      console.log('Admin already exists:', email);
      process.exit(0);
    }

    const hashed = await bcrypt.hash(password, 10);

    const result = await Admin.create({
      first_name: first,
      last_name: last,
      email,
      id_number: idNumber,
      occupation: 'Super Administrator',
      phone_number: '0000000000',
      password: hashed,
      role: 'super_admin'
    });

    console.log('Super admin created with id:', result.insertId);
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Please change the password after first login.');
    process.exit(0);
  } catch (err) {
    console.error('Failed to seed admin:', err);
    process.exit(1);
  }
}

seed();
