import React, { useState } from 'react';
import { 
  Lock, Mail, LayoutDashboard, Wallet, Landmark, 
  ArrowUpCircle, ArrowDownCircle, History, Receipt, CreditCard 
} from 'lucide-react';

const Members = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Mock Data for the Dashboard
  const memberData = {
    name: "John Doe",
    miniBankBalance: 45250,
    memberShares: 125000,
    loanLimit: 350000,
    loanStatus: "Active",
    loanHistory: [
      { id: 1, date: "2023-10-12", time: "14:20", amount: 5000, method: "M-Pesa", code: "RKJ928HDS1" },
      { id: 2, date: "2023-11-12", time: "09:45", amount: 5000, method: "M-Pesa", code: "RLM112JKA5" },
      { id: 3, date: "2023-12-12", time: "11:10", amount: 5000, method: "Bank Transfer", code: "TRX-99021" },
    ]
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app, you'd validate credentials here
    if(email && password) setIsLoggedIn(true);
  };

  // --- LOGIN VIEW ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-full mb-4">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Member Login</h2>
            <p className="text-gray-500">Access your NCDA Investment Dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="email" required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="name@email.com"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                <input 
                  type="password" required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="••••••••"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors">
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- DASHBOARD VIEW ---
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-blue-900 text-white hidden md:block">
        <div className="p-6 border-b border-blue-800">
          <p className="text-xs uppercase tracking-widest text-blue-300 font-semibold">Member Portal</p>
          <h3 className="text-xl font-bold mt-1">NCDA Dashboard</h3>
        </div>
        <nav className="p-4 space-y-2">
          <NavBtn active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={<LayoutDashboard size={20}/>} label="Account Overview" />
          <NavBtn active={activeTab === 'transactions'} onClick={() => setActiveTab('transactions')} icon={<Wallet size={20}/>} label="Deposit & Withdraw" />
          <NavBtn active={activeTab === 'loans'} onClick={() => setActiveTab('loans')} icon={<CreditCard size={20}/>} label="Loan Information" />
          <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center space-x-3 px-4 py-3 text-red-300 hover:bg-red-900/30 rounded-lg transition-colors mt-10">
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        
        {/* Top Summary Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome back, {memberData.name}</h1>
            <p className="text-gray-500">Account Status: <span className="text-green-600 font-bold uppercase text-xs">Verified</span></p>
          </div>
          <div className="flex space-x-4">
            <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
              <p className="text-xs text-gray-500 uppercase">Mini-Bank Balance</p>
              <p className="text-xl font-bold text-blue-600">KSh {memberData.miniBankBalance.toLocaleString()}</p>
            </div>
            <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
              <p className="text-xs text-gray-500 uppercase">Member Shares</p>
              <p className="text-xl font-bold text-green-600">KSh {memberData.memberShares.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl text-white shadow-lg">
              <Landmark className="mb-4 opacity-50" size={40} />
              <h4 className="text-lg opacity-80">Total Investment Value</h4>
              <p className="text-4xl font-extrabold mt-2">KSh {(memberData.miniBankBalance + memberData.memberShares).toLocaleString()}</p>
              <div className="mt-6 pt-6 border-t border-blue-400/30 flex justify-between">
                <span>Loan Limit Available:</span>
                <span className="font-bold">KSh {memberData.loanLimit.toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h4 className="text-lg font-bold mb-4 flex items-center">
                <History className="mr-2 text-blue-600" size={20} /> Quick History
              </h4>
              <div className="space-y-4">
                {memberData.loanHistory.slice(0, 2).map(item => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-bold text-gray-800">Loan Repayment</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                    <p className="text-green-600 font-bold">+ {item.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <h3 className="text-xl font-bold mb-6">Deposit or Withdraw Funds</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <button className="flex items-center justify-center space-x-4 p-10 border-2 border-dashed border-blue-200 rounded-2xl hover:border-blue-600 hover:bg-blue-50 transition-all">
                <ArrowUpCircle className="text-blue-600" size={32} />
                <div className="text-left">
                  <p className="font-bold text-lg">Deposit Money</p>
                  <p className="text-sm text-gray-500">Add to Mini-Bank or Shares</p>
                </div>
              </button>
              <button className="flex items-center justify-center space-x-4 p-10 border-2 border-dashed border-red-200 rounded-2xl hover:border-red-600 hover:bg-red-50 transition-all">
                <ArrowDownCircle className="text-red-600" size={32} />
                <div className="text-left">
                  <p className="font-bold text-lg">Withdraw Money</p>
                  <p className="text-sm text-gray-500">Transfer to M-Pesa or Bank</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'loans' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <LoanStat label="Max Loan Limit" value={`KSh ${memberData.loanLimit.toLocaleString()}`} color="blue" />
              <LoanStat label="Current Status" value={memberData.loanStatus} color="green" />
              <LoanStat label="Total Paid to Date" value="KSh 15,000" color="purple" />
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-800">Repayment Schedule & History</h3>
                <Receipt className="text-gray-400" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                    <tr>
                      <th className="px-6 py-4">Date & Time</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Method</th>
                      <th className="px-6 py-4">Reference/MPesa Code</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {memberData.loanHistory.map((row) => (
                      <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-medium text-gray-800">{row.date}</p>
                          <p className="text-xs text-gray-400">{row.time}</p>
                        </td>
                        <td className="px-6 py-4 font-bold text-blue-600">KSh {row.amount.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-gray-100 rounded text-xs font-semibold">{row.method}</span>
                        </td>
                        <td className="px-6 py-4 font-mono text-sm text-gray-600">{row.code}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// Helper Components
const NavBtn = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
      active ? 'bg-blue-600 text-white shadow-lg' : 'text-blue-200 hover:bg-blue-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium text-sm">{label}</span>
  </button>
);

const LoanStat = ({ label, value, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
    <p className="text-xs text-gray-500 uppercase font-semibold mb-1">{label}</p>
    <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
  </div>
);

export default Members;