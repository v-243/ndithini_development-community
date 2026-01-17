import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, Store, Users, UserCog, Info, MapPin, Phone, Mail, Globe 
} from 'lucide-react';
import Marketplace from './Marketplace';
import AboutUs from './AboutUs';
import Members from './Members';
import AdminDashboard from './Admin';


const NdithiniWebsite = () => {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [currentPage, setCurrentPage] = useState('home');
  const navigate = useNavigate();
  const typingSpeed = isDeleting ? 100 : 200;

  const words = ["Empowering People", "Building Futures", "Growing Together"];
  const welcomeMessage = "Welcome to NDITHINI Community Investment Association";

  // Effect for the dynamic words in the image card
  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setDisplayText(isDeleting 
        ? fullText.substring(0, displayText.length - 1) 
        : fullText.substring(0, displayText.length + 1)
      );

      if (!isDeleting && displayText === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      
      {/* 1 & 2: Navbar with NCDA Logo and Title */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Globe size={24} /> {/* NCDA Icon Graphic */}
            </div>
            <h1 className="text-xl font-bold text-blue-900 tracking-tight">
              NDITHINI COMMUNITY DEVELOPMENT ASSOCIATION
            </h1>
          </div>

          {/* 3: Top Navbar Icons */}
          <div className="flex space-x-6 mt-4 md:mt-0">
            <NavItem icon={<Home size={20}/>} label="Home" onClick={() => setCurrentPage('home')} />
            <NavItem icon={<Store size={20}/>} label="Marketplace" onClick={() => setCurrentPage('marketplace')} />
            <NavItem icon={<Info size={20}/>} label="About Us" onClick={() => setCurrentPage('aboutus')} />
            <NavItem icon={<Users size={20}/>} label="Members" onClick={() => setCurrentPage('members')} />
            <NavItem icon={<UserCog size={20}/>} label="Admin" onClick={() => navigate('/admin-login')} />
          </div>
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'marketplace' ? (
        <Marketplace />
      ) : currentPage === 'aboutus' ? (
        <AboutUs />
      ) : currentPage === 'members' ? (
        <Members />
      ) : currentPage === 'admin' ? (
        <AdminDashboard />
      ) : (
      <main className="flex-grow max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          {/* Welcome Text Left */}
          <div className="p-8 bg-blue-50 rounded-2xl border-l-8 border-blue-600">
            <h2 className="text-4xl font-extrabold text-gray-800 leading-tight">
              {welcomeMessage}
            </h2>
            <p className="mt-4 text-blue-600 font-medium">Supporting local growth through unity.</p>
          </div>

          {/* Image Card Right */}
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl bg-gray-800">
            <img 
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1000" 
              alt="Community" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-3xl font-bold text-white bg-black/30 px-6 py-2 rounded-md">
                {displayText}<span className="animate-pulse">|</span>
              </h3>
            </div>
          </div>
        </div>

        {/* Community Updates Card */}
        <CommunityUpdatesCard />

        {/* 5: Three Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <InfoCard 
            title="Our Mission" 
            text="To facilitate sustainable development through community participation and resource mobilization in Ndithini."
          />
          <InfoCard 
            title="Investment Wings" 
            text="Explore various cooperative opportunities designed to grow wealth for all registered community members."
          />
          <InfoCard 
            title="Upcoming Events" 
            text="Join us for our monthly general meeting and the local marketplace trade fair happening this weekend."
          />
        </div>
      </main>
      )}

      {/* 6: Footer */}
      <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#" className="hover:text-blue-400">About Us</a>
              <a href="#" className="hover:text-blue-400">Marketplace</a>
              <a href="#" className="hover:text-blue-400">Home</a>
              <a href="#" className="hover:text-blue-400">Admin</a>
              <a href="#" className="hover:text-blue-400">Our Vision</a>
              <a href="#" className="hover:text-blue-400">Explore More</a>
              <a href="#" className="hover:text-blue-400">Members</a>
            </div>
          </div>
          
          <div className="text-center">
            <h4 className="text-white font-bold mb-4">Contact Info</h4>
            <div className="flex flex-col items-center space-y-2">
              <div className="flex items-center"><Phone size={16} className="mr-2"/> +254 700 000000</div>
              <div className="flex items-center"><Mail size={16} className="mr-2"/> info@ndithini.org</div>
              <p className="mt-2 text-blue-400 italic">Ndithini Official Page</p>
            </div>
          </div>

          <div className="flex flex-col items-end">
             <div className="flex items-center text-white bg-blue-800 px-4 py-2 rounded-lg">
                <MapPin size={20} className="mr-2" />
                <span className="font-bold">Ndithini</span>
             </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs">
          © {new Date().getFullYear()} NCDA. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

// Helper Component for Nav Items
const NavItem = ({ icon, label, onClick }) => (
  <div onClick={onClick} className="flex flex-col items-center cursor-pointer text-gray-600 hover:text-blue-600 transition-colors">
    {icon}
    <span className="text-xs font-medium mt-1">{label}</span>
  </div>
);

// Helper Component for Info Cards
const InfoCard = ({ title, text }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500 hover:transform hover:-translate-y-2 transition-all">
    <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{text}</p>
    <button className="mt-4 text-blue-600 font-semibold hover:underline">Read more →</button>
  </div>
);

// Community Updates Card Component
const CommunityUpdatesCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const updates = [
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
      title: "Community Market Day",
      description: "Join us for our weekly marketplace where local vendors showcase their products and services."
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-0c2ecd82e5b5?auto=format&fit=crop&q=80&w=1000",
      title: "Training Workshop",
      description: "Free entrepreneurship training sessions for all community members every Thursday evening."
    },
    {
      image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1000",
      title: "Health Initiative",
      description: "Monthly health screening and wellness programs brought to you by NDITHINI."
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
      title: "Education Support",
      description: "Scholarship and education support program for underprivileged children in the community."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % updates.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [updates.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + updates.length) % updates.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % updates.length);
  };

  const current = updates[currentIndex];

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Community Updates</h2>
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Section */}
          <div className="relative h-80 md:h-96 overflow-hidden">
            <img 
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            
            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              →
            </button>
            
            {/* Slide Indicators */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
              {updates.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex ? "bg-blue-600 w-8" : "bg-white/50 w-2"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="text-blue-600 font-semibold text-sm mb-2">UPDATE {currentIndex + 1} OF {updates.length}</span>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">{current.title}</h3>
            <p className="text-gray-600 leading-relaxed mb-6">{current.description}</p>
            <button className="self-start bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NdithiniWebsite;