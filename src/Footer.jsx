import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="flex flex-col">
            <h4 className="font-bold text-lg mb-3">NDITHINI</h4>
            <p className="text-gray-400 text-sm mb-3">Community Investment Association</p>
            <p className="text-gray-400 text-sm">📍 Nairobi, Kenya</p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col">
            <h5 className="font-bold text-sm mb-3">Navigation</h5>
            <Link to="/" className="text-gray-400 hover:text-white text-sm mb-2">Home</Link>
            <Link to="/about" className="text-gray-400 hover:text-white text-sm mb-2">About Us</Link>
            <Link to="/services" className="text-gray-400 hover:text-white text-sm mb-2">Services</Link>
            <Link to="/contact" className="text-gray-400 hover:text-white text-sm">Contact</Link>
          </div>

          {/* Follow Us */}
          <div className="flex flex-col">
            <h5 className="font-bold text-sm mb-3">Follow Us</h5>
            <Link to="/facebook" className="text-gray-400 hover:text-white text-sm mb-2">Facebook</Link>
            <Link to="/twitter" className="text-gray-400 hover:text-white text-sm mb-2">Twitter</Link>
            <Link to="/instagram" className="text-gray-400 hover:text-white text-sm">Instagram</Link>
          </div>

          {/* Developer Info */}
          <div className="flex flex-col">
            <h5 className="font-bold text-sm mb-3">Developed By</h5>
            <p className="text-gray-400 text-sm mb-3">Vincent TechLabs</p>
            <p className="text-gray-400 text-xs mb-2">📱 0700280147</p>
            <p className="text-gray-400 text-xs">✉️ vinmuange008@gmail.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-4">
          <p className="text-center text-gray-500 text-sm">
            © 2026 NDITHINI Community Development Association. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;