import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.warn('No token found in localStorage. User may not be authenticated.');
  }
  return config;
});

// Members API calls (Admin)
export const membersAPI = {
  // Get all members
  getAllMembers: async () => {
    try {
      const response = await api.get('/admin/members');
      return response.data;
    } catch (error) {
      console.error('Error fetching members:', error);
      throw error;
    }
  },

  // Get member by ID
  getMemberById: async (id) => {
    try {
      const response = await api.get(`/admin/members/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching member:', error);
      throw error;
    }
  },

  // Create new member
  createMember: async (memberData) => {
    try {
      console.log('Creating member with data:', memberData);
      const response = await api.post('/admin/members', memberData);
      console.log('Member created successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error creating member:', error.response?.data || error.message);
      throw error;
    }
  },

  // Update member status
  updateMemberStatus: async (id, status) => {
    try {
      const response = await api.put(`/admin/members/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error('Error updating member status:', error);
      throw error;
    }
  },

  // Delete member
  deleteMember: async (id) => {
    try {
      const response = await api.delete(`/admin/members/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting member:', error);
      throw error;
    }
  },

  // Search members
  searchMembers: async (query) => {
    try {
      console.log('Searching members with query:', query);
      const response = await api.get('/admin/members/search', { params: { q: query } });
      console.log('Search results:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error searching members:', error.response?.data || error.message);
      throw error;
    }
  },
};

export const loanRequestsAPI = {
  getAllLoanRequests: async () => {
    try {
      const response = await api.get('/admin/loans');
      return response.data;
    } catch (error) {
      console.error('Error fetching loan requests:', error);
      throw error;
    }
  },
};


// Marketplace API calls
export const marketplaceAPI = {
  // Get all products
  getAllProducts: async (category = null) => {
    try {
      const params = category ? { category } : {};
      const response = await api.get('/marketplace/products', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get product by ID
  getProductById: async (id) => {
    try {
      const response = await api.get(`/marketplace/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  // Get all categories
  getCategories: async () => {
    try {
      const response = await api.get('/marketplace/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Create new product (admin only)
  createProduct: async (productData) => {
    try {
      const formData = new FormData();
      formData.append('name', productData.name);
      formData.append('price', productData.price);
      formData.append('description', productData.description);
      formData.append('category', productData.category || 'General');
      formData.append('size', productData.size || '');
      
      // Handle image - can be File or base64 string
      if (productData.image instanceof File) {
        formData.append('image', productData.image);
      } else if (productData.image && productData.image.startsWith('data:')) {
        // Convert base64 to blob
        const blob = dataURLtoBlob(productData.image);
        formData.append('image', blob, 'product-image.png');
      } else if (!productData.image) {
        throw new Error('Image is required');
      }

      // Debug log
      console.log('Creating product with FormData:', {
        name: productData.name,
        price: productData.price,
        category: productData.category,
        description: productData.description,
        hasImage: !!productData.image
      });

      const response = await api.post('/marketplace/products', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Update product (admin only)
  updateProduct: async (id, productData) => {
    try {
      const response = await api.put(`/marketplace/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  },

  // Delete product (admin only)
  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/marketplace/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  },
};

// Community Updates API calls
export const updatesAPI = {
  // Get all updates
  getAllUpdates: async () => {
    try {
      const response = await api.get('/updates');
      return response.data;
    } catch (error) {
      console.error('Error fetching updates:', error);
      throw error;
    }
  },

  // Get update by ID
  getUpdateById: async (id) => {
    try {
      const response = await api.get(`/updates/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching update:', error);
      throw error;
    }
  },

  // Create new update (admin only)
  createUpdate: async (updateData) => {
    try {
      const formData = new FormData();
      formData.append('title', updateData.title || 'Update');
      formData.append('text', updateData.text);
      
      // Handle image - can be File or base64 string
      if (updateData.image instanceof File) {
        formData.append('image', updateData.image);
      } else if (updateData.image && updateData.image.startsWith('data:')) {
        // Convert base64 to blob
        const blob = dataURLtoBlob(updateData.image);
        formData.append('image', blob, 'update-image.png');
      }

      const response = await api.post('/updates', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error creating update:', error);
      throw error;
    }
  },

  // Update update (admin only)
  updateUpdate: async (id, updateData) => {
    try {
      const response = await api.put(`/updates/${id}`, updateData);
      return response.data;
    } catch (error) {
      console.error('Error updating update:', error);
      throw error;
    }
  },

  // Delete update (admin only)
  deleteUpdate: async (id) => {
    try {
      const response = await api.delete(`/updates/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting update:', error);
      throw error;
    }
  },
};

// Authentication API calls
export const authAPI = {
  // Register new user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('Error registering:', error);
      throw error;
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw error;
    }
  },

  // Get user profile
  getProfile: async () => {
    try {
      const response = await api.get('/auth/profile');
      return response.data;
    } catch (error) {
      console.error('Error fetching profile:', error);
      throw error;
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
  },
};

// Admin authentication API
export const adminAuthAPI = {
  register: async (adminData) => {
    try {
      const response = await api.post('/admin-auth/register', adminData);
      return response.data;
    } catch (error) {
      console.error('Error registering admin:', error.response?.data || error.message);
      throw error;
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/admin-auth/login', { email, password });
      if (response.data.token) {
        // store under the same key used by the app for auth
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('adminInfo', JSON.stringify(response.data.admin));
      }
      return response.data;
    } catch (error) {
      console.error('Error logging in admin:', error.response?.data || error.message);
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const response = await api.get('/admin-auth/profile');
      return response.data;
    } catch (error) {
      console.error('Error fetching admin profile:', error.response?.data || error.message);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminInfo');
  }
};

// Utility function to convert base64 to blob
const dataURLtoBlob = (dataURL) => {
  const arr = dataURL.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
};

export default api;
