import React, { useState, useEffect } from 'react';
import { ShoppingCart, Filter, Search, Info, Loader } from 'lucide-react';
import { marketplaceAPI } from './services/api';

const Marketplace = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState(['All']);

  // Fetch products on component mount and when filter changes
  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch categories on component mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await marketplaceAPI.getAllProducts();
      // Handle both array and object responses
      const productList = Array.isArray(data) ? data : data.products || [];
      setProducts(productList);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setError('Failed to load products. Please try again.');
      // Use mock data as fallback
      setProducts([
        {
          id: 1,
          category: 'Beekeeping',
          name: 'Kenya Top Bar Hive (KTBH)',
          price: 4500,
          description: 'Durable cedar wood beehive.',
          image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=400',
          size: 'Standard'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await marketplaceAPI.getCategories();
      const categoryList = Array.isArray(data) ? data : data.categories || [];
      setCategories(['All', ...categoryList]);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
      // Keep default categories
      setCategories(['All', 'Livestock', 'Water Storage', 'Beekeeping']);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch = 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Community Marketplace</h2>
            <p className="text-gray-500">Supporting Ndithini farmers and local producers</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-2 bg-gray-100 p-2 rounded-lg text-sm font-medium">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none border-none text-gray-700 w-full"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-4 mb-8 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${
                filter === cat 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader size={40} className="text-blue-600 animate-spin mb-4" />
            <p className="text-gray-500">Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8 text-center">
            <p className="text-red-700">{error}</p>
            <button 
              onClick={fetchProducts}
              className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-shadow overflow-hidden">
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={product.image_url} 
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                  {product.category}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{product.name}</h3>
                  <span className="text-blue-600 font-bold text-lg">KSh {product.price}</span>
                </div>
                
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Info size={14} className="mr-1" />
                  Size: {product.size}
                </div>

                <p className="text-gray-600 text-sm line-clamp-2 mb-6">
                  {product.description}
                </p>

                <div className="flex space-x-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center">
                    <ShoppingCart size={18} className="mr-2" />
                    Buy Now
                  </button>
                  <button className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        {/* Empty State */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">No products found matching your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;