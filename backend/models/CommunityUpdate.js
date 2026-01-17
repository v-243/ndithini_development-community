const pool = require('../config/database');

class CommunityUpdate {
  static async create(updateData) {
    const { title, text, image_url, posted_by } = updateData;
    const query = 'INSERT INTO community_updates (title, text, image_url, posted_by) VALUES (?, ?, ?, ?)';
    const [result] = await pool.execute(query, [title, text, image_url, posted_by]);
    return result;
  }

  static async findById(id) {
    const query = 'SELECT * FROM community_updates WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getAll(limit = 10) {
    const query = 'SELECT * FROM community_updates ORDER BY created_at DESC LIMIT ?';
    const [rows] = await pool.execute(query, [limit]);
    return rows;
  }

  static async update(id, updateData) {
    const fields = Object.keys(updateData).map(key => `${key} = ?`).join(', ');
    const values = Object.values(updateData);
    const query = `UPDATE community_updates SET ${fields} WHERE id = ?`;
    const [result] = await pool.execute(query, [...values, id]);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM community_updates WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }

  static async incrementViews(id) {
    const query = 'UPDATE community_updates SET views = views + 1 WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }
}

module.exports = CommunityUpdate;
