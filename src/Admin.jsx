import React, { useState, useEffect } from 'react';
import { 
  Users, Landmark, ShoppingBag, Megaphone, 
  UserPlus, CheckCircle, XCircle, Trash2, Plus, Search, AlertCircle
} from 'lucide-react';
import { marketplaceAPI, updatesAPI, membersAPI } from './services/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('members');
  
  // Member Form State
  const [memberFormData, setMemberFormData] = useState({ bookcardnumber: '', idnumber: '', name: '', email: '', phone: '', status: 'Active' });
  const [loadingMember, setLoadingMember] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [marketFormData, setMarketFormData] = useState({ name: '', price: '', description: '', category: 'General', image: '' });
  const [marketImagePreview, setMarketImagePreview] = useState('');
  const [updateFormData, setUpdateFormData] = useState({ text: '', image: '' });
  const [updateImagePreview, setUpdateImagePreview] = useState('');
  const [loadingMarket, setLoadingMarket] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  
  // --- MOCK DATA STATES ---
  const [members, setMembers] = useState([]);

  const [loanRequests, setLoanRequests] = useState([]);

  const [marketItems, setMarketItems] = useState([]);

  const [updates, setUpdates] = useState([]);

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [membersData, loansData, marketData, updatesData] = await Promise.all([
          membersAPI.getAllMembers(),
          // There is no dedicated API to get all loans, using placeholder
          Promise.resolve([]), 
          marketplaceAPI.getAllProducts(),
          updatesAPI.getAllUpdates()
        ]);
        setMembers(Array.isArray(membersData) ? membersData : []);
        setLoanRequests(Array.isArray(loansData) ? loansData : []);
        setMarketItems(Array.isArray(marketData) ? marketData : []);
        setUpdates(Array.isArray(updatesData) ? updatesData : []);
      } catch (error) {
        setErrorMessage('Failed to load initial data.');
        console.error('Error fetching initial data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  const handleAddMember = async () => {
    if (!memberFormData.bookcardnumber || !memberFormData.idnumber || !memberFormData.name || !memberFormData.email) {
      setErrorMessage('Please fill in all required fields: Book ID, ID Number, Name, and Email');
      return;
    }

    try {
      setLoadingMember(true);
      setErrorMessage('');
      setSuccessMessage('');

      console.log('Sending member data:', {
        bookcardnumber: memberFormData.bookcardnumber,
        idnumber: memberFormData.idnumber,
        name: memberFormData.name,
        email: memberFormData.email,
        phone: memberFormData.phone || null,
        status: memberFormData.status
      });

      await membersAPI.createMember({
        bookcardnumber: memberFormData.bookcardnumber,
        idnumber: memberFormData.idnumber,
        name: memberFormData.name,
        email: memberFormData.email,
        phone: memberFormData.phone || null,
        status: memberFormData.status
      });

      setSuccessMessage('Member added successfully!');
      setMemberFormData({ bookcardnumber: '', idnumber: '', name: '', email: '', phone: '', status: 'Active' });
      
      // Refresh members list
      const updatedMembers = await membersAPI.getAllMembers();
      setMembers(Array.isArray(updatedMembers) ? updatedMembers : []);
      
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error adding member:', err.response?.data || err.message);
      console.error('Full error response:', err.response);
      
      // Check if it's a token/auth issue
      if (err.response?.status === 401 || err.response?.status === 403) {
        setErrorMessage('Authentication error: You may not have admin privileges. Please ensure you are logged in as an admin user.');
      } else {
        const errorMsg = err.response?.data?.message || 'Failed to add member. Please try again.';
        setErrorMessage(errorMsg);
      }
    } finally {
      setLoadingMember(false);
    }
  };

  const handleSearchMembers = async (query) => {
    setSearchQuery(query);
    setErrorMessage('');
    
    if (!query.trim()) {
      // Load all members
      try {
        const allMembers = await membersAPI.getAllMembers();
        setMembers(Array.isArray(allMembers) ? allMembers : []);
      } catch (err) {
        console.error('Error fetching members:', err);
        setErrorMessage('Failed to load members');
      }
    } else {
      // Search for members
      try {
        const searchResults = await membersAPI.searchMembers(query);
        if (searchResults.length === 0) {
          setMembers([]);
        } else {
          setMembers(Array.isArray(searchResults) ? searchResults : []);
        }
      } catch (err) {
        console.error('Error searching members:', err);
        setErrorMessage('Failed to search members. Please try again.');
        setMembers([]);
      }
    }
  };

  const deleteMarketItem = async (id) => {
    try {
      setErrorMessage('');
      await marketplaceAPI.deleteProduct(id);
      setSuccessMessage('Product deleted successfully!');
      // Item will be removed from Marketplace automatically when it fetches again
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error deleting product:', err);
      setErrorMessage('Failed to delete product. Please try again.');
    }
  };

  const postUpdate = async () => {
    if (!updateFormData.text) {
      setErrorMessage('Please enter an update message');
      return;
    }

    try {
      setLoadingUpdate(true);
      setErrorMessage('');
      setSuccessMessage('');

      const updateData = {
        title: 'Update',
        text: updateFormData.text,
        image: updateFormData.image || null,
      };

      await updatesAPI.createUpdate(updateData);
      
      setSuccessMessage('Update posted successfully!');
      setUpdateFormData({ text: '', image: '' });
      setUpdateImagePreview('');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error posting update:', err);
      setErrorMessage('Failed to post update. Please try again.');
    } finally {
      setLoadingUpdate(false);
    }
  };

  const deleteUpdate = async (id) => {
    try {
      setErrorMessage('');
      await updatesAPI.deleteUpdate(id);
      setSuccessMessage('Update deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error deleting update:', err);
      setErrorMessage('Failed to delete update. Please try again.');
    }
  };

  const approveLoan = (id) => {
    setLoanRequests(loanRequests.map(l => l.id === id ? {...l, status: "Approved"} : l));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (5MB limit)
      if (file.size > 5 * 1024 * 1024) {
        setErrorMessage('Image size must be less than 5MB');
        return;
      }
      
      setLoadingImage(true);
      setErrorMessage('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setMarketImagePreview(reader.result);
        setMarketFormData(prevData => ({ ...prevData, image: reader.result }));
        setLoadingImage(false);
      };
      reader.onerror = () => {
        setErrorMessage('Failed to load image');
        setLoadingImage(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const postMarketItem = async () => {
    // Validate all fields with specific error messages
    if (!marketFormData.name) {
      setErrorMessage('Item name is required');
      return;
    }
    if (!marketFormData.category || marketFormData.category === '') {
      setErrorMessage('Category is required');
      return;
    }
    if (!marketFormData.price) {
      setErrorMessage('Price is required');
      return;
    }
    if (!marketImagePreview) {
      setErrorMessage('Image is required - please upload an image and wait for it to load');
      return;
    }

    try {
      setLoadingMarket(true);
      setErrorMessage('');
      setSuccessMessage('');

      const productData = {
        name: marketFormData.name,
        price: parseFloat(marketFormData.price),
        description: marketFormData.description,
        category: marketFormData.category,
        image: marketFormData.image,
      };

      await marketplaceAPI.createProduct(productData);
      
      setSuccessMessage('Product posted to marketplace successfully!');
      setMarketFormData({ name: '', price: '', description: '', category: 'General', image: '' });
      setMarketImagePreview('');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error posting product:', err);
      setErrorMessage('Failed to post product. Please try again.');
    } finally {
      setLoadingMarket(false);
    }
  };

  const handleUpdateImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUpdateImagePreview(reader.result);
        setUpdateFormData({ ...updateFormData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-2xl font-bold text-blue-400 mb-8">NCDA Admin</h2>
        <nav className="space-y-4">
          <AdminNavBtn active={activeTab === 'members'} onClick={() => setActiveTab('members')} icon={<Users size={20}/>} label="Member Database" />
          <AdminNavBtn active={activeTab === 'loans'} onClick={() => setActiveTab('loans')} icon={<Landmark size={20}/>} label="Loan Approvals" />
          <AdminNavBtn active={activeTab === 'market'} onClick={() => setActiveTab('market')} icon={<ShoppingBag size={20}/>} label="Market Management" />
          <AdminNavBtn active={activeTab === 'updates'} onClick={() => setActiveTab('updates')} icon={<Megaphone size={20}/>} label="Home Updates" />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {loading && (
          <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-5 rounded-lg flex items-center">
              <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
              <h2 className="text-xl font-semibold ml-4">Loading Data...</h2>
            </div>
          </div>
        )}
        
        
        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start">
            <CheckCircle className="text-green-600 mr-3 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-green-700">{successMessage}</p>
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start">
            <AlertCircle className="text-red-600 mr-3 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-red-700">{errorMessage}</p>
          </div>
        )}
        
        {/* TAB 1: MEMBER DATABASE & CREATE ACCOUNT */}
        {activeTab === 'members' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-xl font-bold mb-4">Create New Member Account</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input 
                  type="text" 
                  placeholder="Book ID Number" 
                  value={memberFormData.bookcardnumber}
                  onChange={(e) => setMemberFormData({ ...memberFormData, bookcardnumber: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <input 
                  type="text" 
                  placeholder="ID Number (National ID)" 
                  value={memberFormData.idnumber}
                  onChange={(e) => setMemberFormData({ ...memberFormData, idnumber: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={memberFormData.name}
                  onChange={(e) => setMemberFormData({ ...memberFormData, name: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={memberFormData.email}
                  onChange={(e) => setMemberFormData({ ...memberFormData, email: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <input 
                  type="tel" 
                  placeholder="Phone Number" 
                  value={memberFormData.phone}
                  onChange={(e) => setMemberFormData({ ...memberFormData, phone: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                />
                <select 
                  value={memberFormData.status}
                  onChange={(e) => setMemberFormData({ ...memberFormData, status: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="Suspended">Suspended</option>
                </select>
              </div>
              <button 
                onClick={handleAddMember}
                disabled={loadingMember}
                className={`w-full py-3 rounded-lg font-bold flex items-center justify-center transition-colors ${
                  loadingMember 
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <UserPlus size={18} className="mr-2"/> {loadingMember ? 'Adding...' : 'Add Member'}
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 bg-gray-50 border-b flex justify-between">
                <span className="font-bold">Registered Members ({members.length})</span>
                <div className="flex items-center bg-white border rounded px-3">
                  <Search size={18} className="text-gray-400 mr-2"/>
                  <input 
                    type="text" 
                    placeholder="Search members by name, email..." 
                    value={searchQuery}
                    onChange={(e) => handleSearchMembers(e.target.value)}
                    className="outline-none text-sm py-2 w-64" 
                  />
                </div>
              </div>
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-6 py-3">Book ID</th>
                    <th className="px-6 py-3">ID Number</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Phone</th>
                    <th className="px-6 py-3">Mini-Bank</th>
                    <th className="px-6 py-3">Shares</th>
                    <th className="px-6 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {members.length > 0 ? (
                    members.map(m => (
                      <tr key={m.id} className="text-sm hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium font-mono text-blue-600">{m.id}</td>
                        <td className="px-6 py-4 font-mono text-gray-700">{m.idnumber || '-'}</td>
                        <td className="px-6 py-4 font-medium">{m.name}</td>
                        <td className="px-6 py-4">{m.email}</td>
                        <td className="px-6 py-4">{m.phone || '-'}</td>
                        <td className="px-6 py-4 font-bold text-blue-600">KSh {m.balance?.toLocaleString() || '0'}</td>
                        <td className="px-6 py-4 font-bold text-green-600">KSh {m.shares?.toLocaleString() || '0'}</td>
                        <td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          m.status === 'Active' ? 'bg-green-100 text-green-700' :
                          m.status === 'Inactive' ? 'bg-gray-100 text-gray-700' :
                          'bg-red-100 text-red-700'
                        }`}>{m.status}</span></td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="px-6 py-8 text-center text-gray-500">
                        No members found. Add one using the form above.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: LOAN APPROVALS */}
        {activeTab === 'loans' && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-bold mb-6">Pending Loan Requests</h3>
            <div className="space-y-4">
              {loanRequests.map(loan => (
                <div key={loan.id} className="flex items-center justify-between border p-4 rounded-xl">
                  <div>
                    <p className="font-bold">{loan.member}</p>
                    <p className="text-sm text-gray-500">Requested: KSh {loan.amount.toLocaleString()} on {loan.date}</p>
                  </div>
                  <div className="flex space-x-2">
                    {loan.status === "Pending" ? (
                      <>
                        <button onClick={() => approveLoan(loan.id)} className="bg-green-600 text-white px-3 py-1 rounded flex items-center text-sm"><CheckCircle size={16} className="mr-1"/> Approve</button>
                        <button className="bg-red-100 text-red-600 px-3 py-1 rounded flex items-center text-sm"><XCircle size={16} className="mr-1"/> Reject</button>
                      </>
                    ) : (
                      <span className="text-green-600 font-bold uppercase text-xs">Completed</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MARKETPLACE MANAGEMENT */}
        {activeTab === 'market' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold mb-4">Post New Market Item</h3>
              <input 
                type="text" 
                placeholder="Item Name" 
                value={marketFormData.name}
                onChange={(e) => setMarketFormData({ ...marketFormData, name: e.target.value })}
                className="w-full mb-3 p-2 border rounded" 
              />
              <select 
                value={marketFormData.category}
                onChange={(e) => setMarketFormData({ ...marketFormData, category: e.target.value })}
                className="w-full mb-3 p-2 border rounded"
              >
                <option value="General">General</option>
                <option value="Beekeeping">Beekeeping</option>
                <option value="Water Storage">Water Storage</option>
                <option value="Livestock">Livestock</option>
                <option value="Agriculture">Agriculture</option>
              </select>
              <input 
                type="number" 
                placeholder="Price (KSh)" 
                value={marketFormData.price}
                onChange={(e) => setMarketFormData({ ...marketFormData, price: e.target.value })}
                className="w-full mb-3 p-2 border rounded" 
              />
              <textarea 
                placeholder="Description" 
                value={marketFormData.description}
                onChange={(e) => setMarketFormData({ ...marketFormData, description: e.target.value })}
                className="w-full mb-3 p-2 border rounded"
              ></textarea>
              
              {/* Image Upload Section */}
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Upload Item Image</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden" 
                    id="market-image-upload"
                  />
                  <label htmlFor="market-image-upload" className="cursor-pointer">
                    <p className="text-gray-600 text-sm">Click to upload or drag and drop</p>
                    <p className="text-gray-400 text-xs">PNG, JPG, GIF up to 5MB</p>
                  </label>
                </div>
              </div>
              
              {/* Loading Image */}
              {loadingImage && (
                <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                  <p className="text-blue-700 text-sm">Loading image...</p>
                </div>
              )}
              
              {/* Image Preview */}
              {marketImagePreview && !loadingImage && (
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">✓ Image Ready</label>
                  <img 
                    src={marketImagePreview} 
                    alt="Preview" 
                    className="w-full h-48 object-cover rounded-lg border border-green-200"
                  />
                </div>
              )}
              
              <button 
                onClick={postMarketItem}
                disabled={loadingMarket || loadingImage || !marketImagePreview}
                className={`w-full py-2 rounded font-bold transition-colors ${
                  loadingMarket || loadingImage || !marketImagePreview
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {loadingMarket ? 'Posting...' : loadingImage ? 'Loading Image...' : 'Post to Market'}
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-bold mb-4">Active Listings</h3>
              <div className="space-y-4">
                {marketItems.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No active listings. Post items using the form to the left.</p>
                ) : (
                  marketItems.map(item => (
                    <div key={item.id} className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      <img src={item.image} alt={item.name} className="w-full h-32 object-cover" />
                      <div className="p-3">
                        <p className="font-bold text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.description}</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-blue-600">KSh {item.price}</span>
                          <button 
                            onClick={() => deleteMarketItem(item.id)} 
                            className="text-red-500 hover:bg-red-50 p-2 rounded transition-colors"
                          >
                            <Trash2 size={18}/>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: COMMUNITY UPDATES */}
        {activeTab === 'updates' && (
          <div className="max-w-4xl bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-xl font-bold mb-4">Broadcast Update to Homepage</h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Update Form */}
              <div className="border-r pr-6">
                <h4 className="font-semibold text-gray-800 mb-4">Create New Update</h4>
                <textarea 
                  placeholder="What's happening in Ndithini?" 
                  value={updateFormData.text}
                  onChange={(e) => setUpdateFormData({ ...updateFormData, text: e.target.value })}
                  className="w-full p-2 border rounded mb-3 min-h-24 resize-none"
                />
                
                {/* Image Upload Section */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Upload Update Image (Optional)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={handleUpdateImageUpload}
                      className="hidden" 
                      id="update-image-upload"
                    />
                    <label htmlFor="update-image-upload" className="cursor-pointer">
                      <p className="text-gray-600 text-sm">Click to upload image</p>
                      <p className="text-gray-400 text-xs">PNG, JPG, GIF up to 5MB</p>
                    </label>
                  </div>
                </div>
                
                {/* Image Preview */}
                {updateImagePreview && (
                  <div className="mb-4">
                    <label className="block text-sm font-semibold mb-2">Preview</label>
                    <img 
                      src={updateImagePreview} 
                      alt="Preview" 
                      className="w-full h-40 object-cover rounded-lg border"
                    />
                  </div>
                )}
                
                <button 
                  onClick={postUpdate}
                  disabled={loadingUpdate}
                  className={`w-full py-2 rounded font-bold flex items-center justify-center transition-colors ${
                    loadingUpdate 
                      ? 'bg-gray-400 text-gray-600 cursor-not-allowed' 
                      : 'bg-green-600 hover:bg-green-700 text-white'
                  }`}
                >
                  <Plus size={18} className="mr-2"/> {loadingUpdate ? 'Posting...' : 'Post Update'}
                </button>
              </div>
              
              {/* Live Updates Display */}
              <div>
                <h4 className="font-bold text-gray-400 text-sm uppercase mb-4">Live Updates</h4>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {updates.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No updates posted yet. Create one using the form on the left.</p>
                  ) : (
                    updates.map(u => (
                      <div key={u.id} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                        {u.image && (
                          <img src={u.image} alt="Update" className="w-full h-32 object-cover" />
                        )}
                        <div className="p-3">
                          <p className="text-gray-700 text-sm">{u.text}</p>
                          <div className="flex justify-between items-center mt-2">
                            <p className="text-gray-400 text-xs">{u.date}</p>
                            <button 
                              onClick={() => deleteUpdate(u.id)} 
                              className="text-gray-400 hover:text-red-600 transition-colors"
                            >
                              <Trash2 size={16}/>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

const AdminNavBtn = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
      active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-slate-800'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

export default AdminDashboard;