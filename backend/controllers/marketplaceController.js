const MarketplaceProduct = require('../models/MarketplaceProduct');
const Member = require('../models/Member');

const marketplaceController = {
  getAllProducts: async (req, res) => {
    try {
      const { category, searchTerm } = req.query;
      const filters = {};

      if (category && category !== 'All') {
        filters.category = category;
      }
      if (searchTerm) {
        filters.searchTerm = searchTerm;
      }

      const products = await MarketplaceProduct.getAll(filters);
      res.json(products);
    } catch (error) {
      console.error('Get products error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  getProductById: async (req, res) => {
    try {
      const product = await MarketplaceProduct.findById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      console.error('Get product error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  getCategories: async (req, res) => {
    try {
      const categories = await MarketplaceProduct.getCategories();
      const categoryNames = categories.map(c => c.category);
      res.json(['All', ...categoryNames]);
    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  createProduct: async (req, res) => {
    try {
      const { name, category, description, price, size } = req.body;
      const imageUrl = req.file ? `/uploads/${req.file.filename}` : '';

      if (!name || !category || !price) {
        return res.status(400).json({ message: 'Name, category, and price are required' });
      }

      if (!req.file) {
        return res.status(400).json({ message: 'Image is required' });
      }

      // For admin users, seller_id is NULL. For member users, use their bookcardnumber
      const sellerId = req.userType === 'admin' ? null : req.userId;

      const result = await MarketplaceProduct.create({
        name,
        category,
        description,
        price,
        size,
        image_url: imageUrl,
        seller_id: sellerId
      });

      res.status(201).json({
        message: 'Product created successfully',
        productId: result.insertId
      });
    } catch (error) {
      console.error('Create product error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  updateProduct: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await MarketplaceProduct.findById(id);
      
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      // Check if user is seller
      if (product.seller_id !== req.userId && req.userRole !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const updateData = req.body;
      if (req.file) {
        updateData.image_url = `/uploads/${req.file.filename}`;
      }

      await MarketplaceProduct.update(id, updateData);
      res.json({ message: 'Product updated successfully' });
    } catch (error) {
      console.error('Update product error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  },

  deleteProduct: async (req, res) => {
    try {
      const { id } = req.params;
      const product = await MarketplaceProduct.findById(id);
      
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      // Check if user is seller or admin
      if (product.seller_id !== req.userId && req.userRole !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      await MarketplaceProduct.delete(id);
      res.json({ message: 'Product deleted successfully' });
    } catch (error) {
      console.error('Delete product error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
};

module.exports = marketplaceController;
