const pool = require('../config/database');

class Admin {
  // Create a new admin
  static async create(adminData) {
    const { 
      first_name, 
      last_name, 
      email, 
      id_number, 
      occupation, 
      phone_number, 
      password, 
      role = 'admin' 
    } = adminData;

    const query = `
      INSERT INTO admins 
      (first_name, last_name, email, id_number, occupation, phone_number, password, role, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'active')
    `;

    const [result] = await pool.execute(query, [
      first_name,
      last_name,
      email,
      id_number,
      occupation,
      phone_number,
      password,
      role
    ]);

    return result;
  }

  // Find admin by email
  static async findByEmail(email) {
    const query = 'SELECT * FROM admins WHERE email = ? AND status = "active"';
    const [rows] = await pool.execute(query, [email]);
    return rows[0];
  }

  // Find admin by ID
  static async findById(id) {
    const query = 'SELECT * FROM admins WHERE id = ? AND status = "active"';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  // Find admin by ID number
  static async findByIdNumber(id_number) {
    const query = 'SELECT * FROM admins WHERE id_number = ? AND status = "active"';
    const [rows] = await pool.execute(query, [id_number]);
    return rows[0];
  }

  // Get all admins
  static async getAll() {
    const query = `
      SELECT 
        id, 
        first_name, 
        last_name, 
        email, 
        id_number, 
        occupation, 
        phone_number, 
        role, 
        status, 
        last_login, 
        created_at 
      FROM admins 
      ORDER BY created_at DESC
    `;
    const [rows] = await pool.execute(query);
    return rows;
  }

  // Update admin details
  static async update(id, updateData) {
    const fields = Object.keys(updateData)
      .map(key => `${key} = ?`)
      .join(', ');
    
    const values = Object.values(updateData);
    const query = `UPDATE admins SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
    
    const [result] = await pool.execute(query, [...values, id]);
    return result;
  }

  // Update last login
  static async updateLastLogin(id) {
    const query = 'UPDATE admins SET last_login = CURRENT_TIMESTAMP WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }

  // Delete admin
  static async delete(id) {
    const query = 'UPDATE admins SET status = "inactive" WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }

  // Check if email exists
  static async emailExists(email) {
    const query = 'SELECT id FROM admins WHERE email = ?';
    const [rows] = await pool.execute(query, [email]);
    return rows.length > 0;
  }

  // Check if ID number exists
  static async idNumberExists(id_number) {
    const query = 'SELECT id FROM admins WHERE id_number = ?';
    const [rows] = await pool.execute(query, [id_number]);
    return rows.length > 0;
  }
}

module.exports = Admin;
