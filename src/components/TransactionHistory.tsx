import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  ChevronDown
} from 'lucide-react';

const TransactionHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('january');

  const transactions = [
    {
      id: 1,
      type: 'received',
      amount: 1250.00,
      description: 'Salary Payment',
      category: 'Income',
      date: '2025-01-08',
      time: '09:30 AM',
      status: 'completed'
    },
    {
      id: 2,
      type: 'sent',
      amount: 45.99,
      description: 'Grocery Store',
      category: 'Food',
      date: '2025-01-07',
      time: '02:15 PM',
      status: 'completed'
    },
    {
      id: 3,
      type: 'sent',
      amount: 120.00,
      description: 'Electric Bill',
      category: 'Utilities',
      date: '2025-01-06',
      time: '11:45 AM',
      status: 'completed'
    },
    {
      id: 4,
      type: 'received',
      amount: 75.00,
      description: 'From John Doe',
      category: 'Transfer',
      date: '2025-01-05',
      time: '04:20 PM',
      status: 'completed'
    },
    {
      id: 5,
      type: 'sent',
      amount: 89.99,
      description: 'Internet Bill',
      category: 'Utilities',
      date: '2025-01-04',
      time: '10:20 AM',
      status: 'pending'
    },
    {
      id: 6,
      type: 'sent',
      amount: 25.50,
      description: 'Coffee Shop',
      category: 'Food',
      date: '2025-01-03',
      time: '08:15 AM',
      status: 'completed'
    },
    {
      id: 7,
      type: 'received',
      amount: 200.00,
      description: 'Freelance Payment',
      category: 'Income',
      date: '2025-01-02',
      time: '03:45 PM',
      status: 'completed'
    },
    {
      id: 8,
      type: 'sent',
      amount: 15.00,
      description: 'Parking Fee',
      category: 'Transportation',
      date: '2025-01-01',
      time: '12:30 PM',
      status: 'completed'
    }
  ];

  const filters = [
    { id: 'all', name: 'All Transactions' },
    { id: 'sent', name: 'Sent' },
    { id: 'received', name: 'Received' },
    { id: 'pending', name: 'Pending' },
  ];

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         transaction.type === selectedFilter || 
                         transaction.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h1 className="text-2xl font-bold text-gray-900">Transaction History</h1>
          <div className="flex items-center space-x-3">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="january">January 2025</option>
              <option value="december">December 2024</option>
              <option value="november">November 2024</option>
            </select>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search transactions..."
            />
          </div>
          
          {/* Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {filters.map(filter => (
                <option key={filter.id} value={filter.id}>{filter.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Transaction Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm text-gray-500 mb-2">Total Income</h3>
          <p className="text-2xl font-bold text-green-600">$1,525.00</p>
          <p className="text-sm text-green-600 mt-1">↗ +8.2% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm text-gray-500 mb-2">Total Expenses</h3>
          <p className="text-2xl font-bold text-red-600">$296.48</p>
          <p className="text-sm text-red-600 mt-1">↗ +12.5% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-sm text-gray-500 mb-2">Net Balance</h3>
          <p className="text-2xl font-bold text-blue-600">+$1,228.52</p>
          <p className="text-sm text-green-600 mt-1">↗ +5.8% from last month</p>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            All Transactions ({filteredTransactions.length})
          </h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {filteredTransactions.map((transaction) => (
            <div key={transaction.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    transaction.type === 'received' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'received' ? (
                      <ArrowDownRight className="h-6 w-6 text-green-600" />
                    ) : (
                      <ArrowUpRight className="h-6 w-6 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.description}</p>
                    <p className="text-sm text-gray-500">{transaction.category}</p>
                    <p className="text-sm text-gray-500">{transaction.date} • {transaction.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-semibold ${
                    transaction.type === 'received' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'received' ? '+' : '-'}${transaction.amount.toFixed(2)}
                  </p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    transaction.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-500">No transactions found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;