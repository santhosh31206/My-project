import React, { useState } from 'react';
import { 
  PieChart, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Target,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

const Budget = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');

  const budgetCategories = [
    {
      id: 1,
      name: 'Food & Dining',
      budget: 500,
      spent: 342.50,
      color: 'bg-red-500',
      icon: '🍽️'
    },
    {
      id: 2,
      name: 'Transportation',
      budget: 200,
      spent: 145.30,
      color: 'bg-blue-500',
      icon: '🚗'
    },
    {
      id: 3,
      name: 'Utilities',
      budget: 300,
      spent: 289.99,
      color: 'bg-yellow-500',
      icon: '⚡'
    },
    {
      id: 4,
      name: 'Entertainment',
      budget: 150,
      spent: 89.25,
      color: 'bg-purple-500',
      icon: '🎬'
    },
    {
      id: 5,
      name: 'Shopping',
      budget: 250,
      spent: 198.40,
      color: 'bg-pink-500',
      icon: '🛍️'
    },
    {
      id: 6,
      name: 'Healthcare',
      budget: 100,
      spent: 45.00,
      color: 'bg-green-500',
      icon: '🏥'
    }
  ];

  const getBudgetStatus = (spent: number, budget: number) => {
    const percentage = (spent / budget) * 100;
    if (percentage >= 90) return { status: 'warning', color: 'text-red-600' };
    if (percentage >= 75) return { status: 'caution', color: 'text-yellow-600' };
    return { status: 'good', color: 'text-green-600' };
  };

  const totalBudget = budgetCategories.reduce((sum, cat) => sum + cat.budget, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h1 className="text-2xl font-bold text-gray-900">Budget Overview</h1>
          <div className="flex items-center space-x-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="weekly">This Week</option>
              <option value="monthly">This Month</option>
              <option value="yearly">This Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Budget Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900">${totalBudget.toFixed(2)}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Target className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-sm text-blue-600 mt-2">Monthly allocation</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Spent</p>
              <p className="text-2xl font-bold text-red-600">${totalSpent.toFixed(2)}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingUp className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-sm text-red-600 mt-2">{((totalSpent / totalBudget) * 100).toFixed(1)}% of budget</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Remaining</p>
              <p className="text-2xl font-bold text-green-600">${(totalBudget - totalSpent).toFixed(2)}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingDown className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-green-600 mt-2">{(((totalBudget - totalSpent) / totalBudget) * 100).toFixed(1)}% available</p>
        </div>
      </div>

      {/* Budget Categories */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Budget Categories</h3>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Add Category</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {budgetCategories.map((category) => {
            const percentage = (category.spent / category.budget) * 100;
            const status = getBudgetStatus(category.spent, category.budget);
            
            return (
              <div key={category.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{category.icon}</span>
                    <div>
                      <p className="font-medium text-gray-900">{category.name}</p>
                      <p className="text-sm text-gray-500">
                        ${category.spent.toFixed(2)} of ${category.budget.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${status.color}`}>
                      {percentage.toFixed(1)}%
                    </p>
                    <div className="flex items-center space-x-1 mt-1">
                      {status.status === 'warning' && <AlertCircle className="h-4 w-4 text-red-600" />}
                      {status.status === 'caution' && <AlertCircle className="h-4 w-4 text-yellow-600" />}
                      {status.status === 'good' && <CheckCircle className="h-4 w-4 text-green-600" />}
                      <span className={`text-sm ${status.color}`}>
                        ${(category.budget - category.spent).toFixed(2)} left
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      percentage >= 90 ? 'bg-red-500' :
                      percentage >= 75 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Spending Insights */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending Trends</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-green-800">You're under budget this month!</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <span className="text-yellow-800">Food spending is approaching limit</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget Tips</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-600">Try to reduce dining out expenses to stay within your food budget.</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-600">Consider carpooling or public transport to save on transportation costs.</p>
            </div>
            <div className="flex items-start space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-600">Set up automatic transfers to savings to build your emergency fund.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budget;