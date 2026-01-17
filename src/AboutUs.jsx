import React from 'react';
import { Target, Eye, Users, ShieldCheck, TrendingUp, Handshake } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="bg-white">
      {/* Hero Section - About Us */}
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About NCDA</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Driving socio-economic transformation in Ndithini through unity, 
            innovation, and sustainable investment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* 1. Who We Are Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              The <strong>Ndithini Community Development Association (NCDA)</strong> is a community-led 
              organization dedicated to improving the livelihoods of the people of Ndithini. 
              Founded on the principles of mutual aid and collective growth, we bridge the gap 
              between local potential and modern economic opportunities.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We serve as a central hub for community investment, providing our members with 
              access to modern farming techniques, water security solutions, and a structured 
              marketplace to trade their products at fair prices.
            </p>
          </div>
          <div className="bg-blue-50 p-8 rounded-2xl">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <span className="block text-3xl font-bold text-blue-600">500+</span>
                <span className="text-gray-500 text-sm">Active Members</span>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <span className="block text-3xl font-bold text-blue-600">10+</span>
                <span className="text-gray-500 text-sm">Active Projects</span>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <span className="block text-3xl font-bold text-blue-600">KSh 2M</span>
                <span className="text-gray-500 text-sm">Community Fund</span>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <span className="block text-3xl font-bold text-blue-600">100%</span>
                <span className="text-gray-500 text-sm">Community Led</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mb-6">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To be the leading model for community-driven development in the region, 
              where every household in Ndithini is economically empowered, food secure, 
              and self-reliant.
            </p>
          </div>
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center text-white mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To mobilize community resources, promote modern agricultural practices, 
              and facilitate collective investment opportunities that guarantee 
              sustainable wealth creation for our members.
            </p>
          </div>
        </div>

        {/* 3. Core Values Grid */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Our Core Values</h2>
          <p className="text-gray-500 mt-2">The pillars that hold our association together</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ValueCard 
            icon={<ShieldCheck className="text-blue-600" />} 
            title="Integrity" 
            desc="Total transparency in how we manage community funds and investments." 
          />
          <ValueCard 
            icon={<Users className="text-blue-600" />} 
            title="Unity" 
            desc="One voice, one community. We believe in the power of working together." 
          />
          <ValueCard 
            icon={<TrendingUp className="text-blue-600" />} 
            title="Innovation" 
            desc="Embracing modern technology in dairy, water, and bee-keeping." 
          />
          <ValueCard 
            icon={<Handshake className="text-blue-600" />} 
            title="Accountability" 
            desc="Being responsible to our members and the future generations of Ndithini." 
          />
        </div>
      </div>
    </div>
  );
};

// Helper Component for Values
const ValueCard = ({ icon, title, desc }) => (
  <div className="p-8 border border-gray-100 rounded-2xl hover:bg-blue-50 transition-colors group">
    <div className="mb-4 transform group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="text-xl font-bold mb-2">{title}</h4>
    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

export default AboutUs;