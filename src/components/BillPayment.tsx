import React, { useState } from 'react';
import { 
  Zap, 
  Wifi, 
  Phone, 
  Droplets, 
  Car, 
  CreditCard, 
  Calendar,
  Clock
} from 'lucide-react';

const BillPayment = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const billCategories = [
    { id: 'electricity', name: 'Electricity', icon: Zap, color: 'bg-yellow-500' },
    { id: 'internet', name: 'Internet', icon: Wifi, color: 'bg-blue-500' },
    { id: 'phone', name: 'Phone', icon: Phone, color: 'bg-green-500' },
    { id: 'water', name: 'Water', icon: Droplets, color: 'bg-cyan-500' },
    { id: 'gas', name: 'Gas', icon: Car, color: 'bg-red-500' },
    { id: 'credit', name: 'Credit Card', icon: CreditCard, color: 'bg-purple-500' },
  ];

  const upcomingBills = [
    {
      id: 1,
      name: 'Electricity Bill',
      provider: 'PowerCorp',
      amount: 120.50,
      dueDate: 'Jan 15, 2025',
      status: 'pending'
    },
    {
      id: 2,
      name: 'Internet Bill',
      provider: 'NetSpeed',
      amount: 89.99,
      dueDate: 'Jan 18, 2025',
      status: 'pending'
    },
    {
      id: 3,
      name: 'Phone Bill',
      provider: 'MobileMax',
      amount: 65.00,
      dueDate: 'Jan 20, 2025',
      status: 'pending'
    }
  ];

  const handlePayBill = () => {
    if (selectedCategory && amount && accountNumber) {
      const category = billCategories.find(c => c.id === selectedCategory);
      alert(`Payment of $${amount} for ${category?.name} has been processed successfully!`);
      setSelectedCategory('');
      setAmount('');
      setAccountNumber('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Bill Categories */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Pay Bills</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {billCategories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                  selectedCategory === category.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Payment Form */}
        {selectedCategory && (
          <div className="space-y-4 pt-6 border-t border-gray-200">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Number
                </label>
                <input
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter account number"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-500 text-lg">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                    placeholder="0.00"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handlePayBill}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Pay Now
            </button>
          </div>
        )}
      </div>

      {/* Upcoming Bills */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-500" />
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Bills</h3>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {upcomingBills.map((bill) => (
            <div key={bill.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{bill.name}</p>
                    <p className="text-sm text-gray-500">{bill.provider}</p>
                    <p className="text-sm text-gray-500">Due: {bill.dueDate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-gray-900">${bill.amount}</p>
                  <button className="mt-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors">
                    Pay Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Auto Pay Settings */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Auto Pay Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Zap className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="font-medium text-gray-900">Electricity Bill</p>
                <p className="text-sm text-gray-500">Auto pay on 15th every month</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Wifi className="h-5 w-5 text-blue-500" />
              <div>
                <p className="font-medium text-gray-900">Internet Bill</p>
                <p className="text-sm text-gray-500">Auto pay on 18th every month</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillPayment;