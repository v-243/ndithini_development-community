const pool = require('../config/database');

class Member {
  static async create(memberData) {
    const { bookcardnumber, idnumber, name, email, password, phone, address, status } = memberData;
    const query = 'INSERT INTO members (bookcardnumber, idnumber, name, email, password, phone, address, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const [result] = await pool.execute(query, [
      bookcardnumber, 
      idnumber, 
      name, 
      email, 
      password || 'default123', 
      phone || null, 
      address || null,
      status || 'Active'
    ]);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM members WHERE bookcardnumber = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM members WHERE email = ?';
    const [rows] = await pool.execute(query, [email]);
    return rows[0];
  }

  static async getAll() {
    const query = 'SELECT bookcardnumber as id, idnumber, name, email, phone, mini_bank_balance as balance, member_shares as shares, loan_status, status, created_at FROM members';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async update(id, updateData) {
    const fields = Object.keys(updateData).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updateData);
    const query = `UPDATE members SET ${fields} WHERE bookcardnumber = ?`;
    const [result] = await pool.execute(query, [...values, id]);
    return result;
  }

  static async updateBalance(id, newBalance) {
    const query = 'UPDATE members SET mini_bank_balance = ? WHERE bookcardnumber = ?';
    const [result] = await pool.execute(query, [newBalance, id]);
    return result;
  }

  static async updateShares(id, newShares) {
    const query = 'UPDATE members SET member_shares = ? WHERE bookcardnumber = ?';
    const [result] = await pool.execute(query, [newShares, id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM members WHERE bookcardnumber = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }

  static async search(query) {
    const searchQuery = '%' + query + '%';
    const sql = `SELECT bookcardnumber as id, idnumber, name, email, phone, mini_bank_balance as balance, member_shares as shares, loan_status, status, created_at 
                 FROM members 
                 WHERE name LIKE ? OR email LIKE ? OR phone LIKE ? OR bookcardnumber LIKE ? OR idnumber LIKE ?
                 ORDER BY created_at DESC`;
    const [rows] = await pool.execute(sql, [searchQuery, searchQuery, searchQuery, searchQuery, searchQuery]);
    return rows;
  }
}

module.exports = Member;
