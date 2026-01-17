const pool = require('../config/database');

class LoanRequest {
  static async create(loanData) {
    const { member_id, amount, purpose, interest_rate, repayment_period } = loanData;
    const query = 'INSERT INTO loan_requests (member_id, amount, purpose, interest_rate, repayment_period) VALUES (?, ?, ?, ?, ?)';
    const [result] = await pool.execute(query, [member_id, amount, purpose, interest_rate, repayment_period]);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM loan_requests WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getAll(filters = {}) {
    let query = 'SELECT lr.*, m.name as member_name FROM loan_requests lr JOIN members m ON lr.member_id = m.id';
    const params = [];

    if (filters.status) {
      query += ' WHERE loan_status = ?';
      params.push(filters.status);
    }

    query += ' ORDER BY lr.created_at DESC';
    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async getByMemberId(memberId) {
    const query = 'SELECT * FROM loan_requests WHERE member_id = ? ORDER BY created_at DESC';
    const [rows] = await pool.execute(query, [memberId]);
    return rows;
  }

  static async updateStatus(id, status) {
    const query = 'UPDATE loan_requests SET loan_status = ? WHERE id = ?';
    const [result] = await pool.execute(query, [status, id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM loan_requests WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }
}

module.exports = LoanRequest;
