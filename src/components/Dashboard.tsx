import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Plus, 
  Eye, 
  EyeOff,
  TrendingUp,
  Wallet,
  CreditCard
} from 'lucide-react';
import { useState } from 'react';

const Dashboard = () => {
  const [showBalance, setShowBalance] = useState(true);

  const recentTransactions = [
    {
      id: 1,
      type: 'received',
      amount: 1250.00,
      description: 'Salary Payment',
      date: '2025-01-08',
      time: '09:30 AM'
    },
    {
      id: 2,
      type: 'sent',
      amount: 45.99,
      description: 'Grocery Store',
      date: '2025-01-07',
      time: '02:15 PM'
    },
    {
      id: 3,
      type: 'sent',
      amount: 120.00,
      description: 'Electric Bill',
      date: '2025-01-06',
      time: '11:45 AM'
    },
    {
      id: 4,
      type: 'received',
      amount: 75.00,
      description: 'From John Doe',
      date: '2025-01-05',
      time: '04:20 PM'
    }
  ];

  const quickActions = [
    { name: 'Send Money', icon: ArrowUpRight, color: 'bg-blue-500' },
    { name: 'Request Money', icon: ArrowDownRight, color: 'bg-green-500' },
    { name: 'Add Money', icon: Plus, color: 'bg-purple-500' },
    { name: 'Pay Bills', icon: CreditCard, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-blue-100 text-sm">Total Balance</p>
            <div className="flex items-center space-x-2">
              <h2 className="text-3xl font-bold">
                {showBalance ? '$2,847.50' : '••••••'}
              </h2>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
              >
                {showBalance ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
          <Wallet className="h-8 w-8 text-blue-200" />
        </div>
        
        <div className="flex justify-between text-sm text-blue-100">
          <span>Available: $2,500.00</span>
          <span>Pending: $347.50</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              className="bg-white p-4 rounded-lg shadow-sm border hover:shadow-md transition-shadow group"
            >
              <div className={`${action.color} w-10 h-10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-700">{action.name}</span>
            </button>
          );
        })}
      </div>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">This Month Income</p>
              <p className="text-2xl font-bold text-green-600">$3,420.00</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-2">↗ +12.5% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">This Month Expenses</p>
              <p className="text-2xl font-bold text-red-600">$1,890.50</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <ArrowDownRight className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-red-600 mt-2">↗ +8.2% from last month</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Savings</p>
              <p className="text-2xl font-bold text-blue-600">$1,529.50</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Wallet className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-2">↗ +4.1% from last month</p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Transactions</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'received' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'received' ? (
                      <ArrowDownRight className={`h-5 w-5 ${
                        transaction.type === 'received' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    ) : (
                      <ArrowUpRight className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{transaction.date} • {transaction.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'received' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'received' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 border-t border-gray-200">
          <button className="w-full text-blue-600 font-medium hover:text-blue-700 transition-colors">
            View All Transactions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;