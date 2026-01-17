const pool = require('../config/database');

class Order {
  static async create(orderData) {
    const { buyer_id, product_id, quantity, total_amount, payment_method } = orderData;
    const query = 'INSERT INTO orders (buyer_id, product_id, quantity, total_amount, payment_method) VALUES (?, ?, ?, ?, ?)';
    const [result] = await pool.execute(query, [buyer_id, product_id, quantity, total_amount, payment_method]);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM orders WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getByBuyerId(buyerId) {
    const query = 'SELECT o.*, p.name as product_name, p.image_url FROM orders o JOIN marketplace_products p ON o.product_id = p.id WHERE o.buyer_id = ? ORDER BY o.created_at DESC';
    const [rows] = await pool.execute(query, [buyerId]);
    return rows;
  }

  static async getAll() {
    const query = 'SELECT o.*, p.name as product_name, m.name as buyer_name FROM orders o JOIN marketplace_products p ON o.product_id = p.id JOIN members m ON o.buyer_id = m.id ORDER BY o.created_at DESC';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async updateStatus(id, status) {
    const query = 'UPDATE orders SET order_status = ? WHERE id = ?';
    const [result] = await pool.execute(query, [status, id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM orders WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }
}

module.exports = Order;
