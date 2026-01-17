const CommunityUpdate = require('../models/CommunityUpdate');

const updateController = {
  getAllUpdates: async (req, res) => {
    try {
      const limit = req.query.limit || 10;
      const updates = await CommunityUpdate.getAll(limit);
      res.json(updates);
    } catch (error) {
      console.error('Get updates error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  getUpdateById: async (req, res) => {
    try {
      const update = await CommunityUpdate.findById(req.params.id);
      if (!update) {
        return res.status(404).json({ message: 'Update not found' });
      }
      
      // Increment views
      await CommunityUpdate.incrementViews(req.params.id);
      
      res.json(update);
    } catch (error) {
      console.error('Get update error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  createUpdate: async (req, res) => {
    try {
      const { title, text } = req.body;
      const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

      if (!text) {
        return res.status(400).json({ message: 'Update text is required' });
      }

      const result = await CommunityUpdate.create({
        title,
        text,
        image_url: imageUrl,
        posted_by: req.userId
      });

      res.status(201).json({
        message: 'Update posted successfully',
        updateId: result.insertId
      });
    } catch (error) {
      console.error('Create update error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  updateUpdate: async (req, res) => {
    try {
      const { id } = req.params;
      const update = await CommunityUpdate.findById(id);
      
      if (!update) {
        return res.status(404).json({ message: 'Update not found' });
      }

      // Check authorization
      if (update.posted_by !== req.userId && req.userRole !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const updateData = req.body;
      if (req.file) {
        updateData.image_url = `/uploads/${req.file.filename}`;
      }

      await CommunityUpdate.update(id, updateData);
      res.json({ message: 'Update modified successfully' });
    } catch (error) {
      console.error('Update error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  deleteUpdate: async (req, res) => {
    try {
      const { id } = req.params;
      const update = await CommunityUpdate.findById(id);
      
      if (!update) {
        return res.status(404).json({ message: 'Update not found' });
      }

      // Check authorization
      if (update.posted_by !== req.userId && req.userRole !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      await CommunityUpdate.delete(id);
      res.json({ message: 'Update deleted successfully' });
    } catch (error) {
      console.error('Delete update error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = updateController;
