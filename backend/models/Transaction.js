const pool = require('../config/database');

class Transaction {
  static async create(transactionData) {
    const { member_id, transaction_type, amount, balance_before, balance_after, reference_code, method, description } = transactionData;
    const query = 'INSERT INTO transactions (member_id, transaction_type, amount, balance_before, balance_after, reference_code, method, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
    const [result] = await pool.execute(query, [member_id, transaction_type, amount, balance_before, balance_after, reference_code, method, description]);
    return result;
  }

  static async getByMemberId(memberId) {
    const query = 'SELECT * FROM transactions WHERE member_id = ? ORDER BY created_at DESC LIMIT 20';
    const [rows] = await pool.execute(query, [memberId]);
    return rows;
  }

  static async getAll() {
    const query = 'SELECT * FROM transactions ORDER BY created_at DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }
}

module.exports = Transaction;
