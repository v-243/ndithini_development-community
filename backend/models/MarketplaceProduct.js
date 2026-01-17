const pool = require('../config/database');

class MarketplaceProduct {
  static async create(productData) {
    const { name, category, description, price, size, image_url, seller_id } = productData;
    const query = 'INSERT INTO marketplace_products (name, category, description, price, size, image_url, seller_id) VALUES (?, ?, ?, ?, ?, ?, ?)';
    const [result] = await pool.execute(query, [name, category, description, price, size, image_url, seller_id]);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM marketplace_products WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getAll(filters = {}) {
    let query = 'SELECT * FROM marketplace_products WHERE status = "Active"';
    const params = [];

    if (filters.category) {
      query += ' AND category = ?';
      params.push(filters.category);
    }

    if (filters.searchTerm) {
      query += ' AND (name LIKE ? OR description LIKE ?)';
      params.push(`%${filters.searchTerm}%`, `%${filters.searchTerm}%`);
    }

    query += ' ORDER BY created_at DESC';
    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async getCategories() {
    const query = 'SELECT DISTINCT category FROM marketplace_products WHERE status = "Active"';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async update(id, updateData) {
    const fields = Object.keys(updateData).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updateData);
    const query = `UPDATE marketplace_products SET ${fields} WHERE id = ?`;
    const [result] = await pool.execute(query, [...values, id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM marketplace_products WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }
}

module.exports = MarketplaceProduct;
