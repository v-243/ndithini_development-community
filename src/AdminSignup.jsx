import React, { useState } from 'react';
import { adminAuthAPI } from './services/api';

const AdminSignup = ({ onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    id_number: '',
    occupation: '',
    phone_number: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic validation
    if (!formData.first_name || !formData.last_name || !formData.id_number || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      const res = await adminAuthAPI.register(formData);
      setSuccess('Admin account created successfully. You can now login.');
      setFormData({ first_name: '', last_name: '', id_number: '', occupation: '', phone_number: '', email: '', password: '', confirmPassword: '' });
      setTimeout(() => {
        onSwitchToLogin();
      }, 1500);
    } catch (err) {
      console.error('Signup error:', err);
      setError(err.response?.data?.message || 'Failed to create admin account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Register Admin</h2>

      {error && <div className="text-red-600 text-sm">{error}</div>}
      {success && <div className="text-green-600 text-sm">{success}</div>}

      <div className="grid grid-cols-2 gap-2">
        <input name="first_name" value={formData.first_name} onChange={handleChange} placeholder="First name" className="p-2 border rounded" />
        <input name="last_name" value={formData.last_name} onChange={handleChange} placeholder="Last name" className="p-2 border rounded" />
      </div>

      <input name="id_number" value={formData.id_number} onChange={handleChange} placeholder="ID number" className="w-full p-2 border rounded" />
      <input name="occupation" value={formData.occupation} onChange={handleChange} placeholder="Occupation" className="w-full p-2 border rounded" />
      <input name="phone_number" value={formData.phone_number} onChange={handleChange} placeholder="Phone number" className="w-full p-2 border rounded" />
      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" />
      <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Password" className="w-full p-2 border rounded" />
      <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm password" className="w-full p-2 border rounded" />

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Creating...' : 'Create Admin'}</button>
        <button type="button" onClick={onSwitchToLogin} className="bg-gray-200 px-4 py-2 rounded">Back to Login</button>
      </div>
    </form>
  );
};

export default AdminSignup;
