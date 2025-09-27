import React, { useState } from 'react';
import { QrCode, Scan, Camera, Download, Share2 } from 'lucide-react';

const QRPayment = () => {
  const [activeTab, setActiveTab] = useState('generate');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const generateQR = () => {
    if (amount) {
      alert(`QR Code generated for $${amount}${description ? ` - ${description}` : ''}`);
    }
  };

  const startScanning = () => {
    setIsScanning(true);
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      alert('Payment successful! Received $25.50 from merchant.');
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm border p-1">
        <div className="grid grid-cols-2 gap-1">
          <button
            onClick={() => setActiveTab('generate')}
            className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'generate'
                ? 'bg-blue-500 text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <QrCode className="h-4 w-4" />
            <span>Generate QR</span>
          </button>
          <button
            onClick={() => setActiveTab('scan')}
            className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'scan'
                ? 'bg-blue-500 text-white'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Scan className="h-4 w-4" />
            <span>Scan QR</span>
          </button>
        </div>
      </div>

      {activeTab === 'generate' && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Generate QR Code</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (Optional)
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
              <p className="text-sm text-gray-500 mt-1">Leave blank for flexible amount</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="What's this payment for?"
              />
            </div>

            <button
              onClick={generateQR}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <QrCode className="h-5 w-5" />
              <span>Generate QR Code</span>
            </button>
          </div>

          {/* QR Code Display */}
          <div className="mt-8 text-center">
            <div className="bg-gray-100 p-8 rounded-lg border-2 border-dashed border-gray-300">
              <QrCode className="h-24 w-24 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">QR Code will appear here</p>
              {amount && (
                <p className="text-sm text-gray-600 mt-2">
                  Amount: ${amount}{description && ` - ${description}`}
                </p>
              )}
            </div>
            
            {amount && (
              <div className="flex justify-center space-x-4 mt-6">
                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="h-4 w-4" />
                  <span>Save</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'scan' && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Scan QR Code</h2>
          
          {!isScanning ? (
            <div className="text-center">
              <div className="bg-gray-100 p-12 rounded-lg border-2 border-dashed border-gray-300 mb-6">
                <Camera className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">Position QR code within the frame</p>
                <p className="text-sm text-gray-400">Camera will activate when you start scanning</p>
              </div>
              
              <button
                onClick={startScanning}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
              >
                <Scan className="h-5 w-5" />
                <span>Start Scanning</span>
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-blue-100 p-12 rounded-lg border-2 border-blue-300 mb-6">
                <div className="animate-pulse">
                  <Scan className="h-24 w-24 text-blue-500 mx-auto mb-4" />
                </div>
                <p className="text-blue-700 font-medium">Scanning QR Code...</p>
                <p className="text-sm text-blue-600 mt-2">Keep the camera steady</p>
              </div>
              
              <button
                onClick={() => setIsScanning(false)}
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Cancel Scanning
              </button>
            </div>
          )}

          {/* Recent QR Scans */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Scans</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <QrCode className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Coffee Shop</p>
                    <p className="text-sm text-gray-500">Jan 8, 2025 • 10:30 AM</p>
                  </div>
                </div>
                <span className="text-green-600 font-semibold">$8.50</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <QrCode className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Gas Station</p>
                    <p className="text-sm text-gray-500">Jan 7, 2025 • 06:15 PM</p>
                  </div>
                </div>
                <span className="text-green-600 font-semibold">$45.00</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QRPayment;