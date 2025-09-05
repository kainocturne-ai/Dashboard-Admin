
import React from 'react';
import { CheckCircle, Smartphone } from 'lucide-react';
import { Pricing } from '../types';

interface SignupFormProps {
  selectedPlan: 'unlimited' | 'enterprise';
  setSelectedPlan: (plan: 'unlimited' | 'enterprise') => void;
  pricing: Pricing;
  newCustomerPhone: string;
  setNewCustomerPhone: (phone: string) => void;
  handleNewSignup: () => void;
  isLoading: boolean;
}

const SignupForm: React.FC<SignupFormProps> = ({
  selectedPlan,
  setSelectedPlan,
  pricing,
  newCustomerPhone,
  setNewCustomerPhone,
  handleNewSignup,
  isLoading,
}) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow p-8">
        <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800">New Customer Signup</h3>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div 
            className={`p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
              selectedPlan === 'unlimited' ? 'border-blue-600 bg-blue-50 shadow-md' : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedPlan('unlimited')}
          >
            <h4 className="text-xl font-bold mb-2">Unlimited Plan</h4>
            <div className="text-2xl font-bold text-blue-600 mb-4">
              $100<span className="text-base font-normal">/week</span> • $375<span className="text-base font-normal">/month</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              {pricing.unlimited.features.map((feature, idx) => (
                <li key={idx} className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div 
            className={`p-6 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
              selectedPlan === 'enterprise' ? 'border-purple-600 bg-purple-50 shadow-md' : 'border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => setSelectedPlan('enterprise')}
          >
            <h4 className="text-xl font-bold mb-2">Enterprise Plan</h4>
            <div className="text-2xl font-bold text-purple-600 mb-4">
              $300<span className="text-base font-normal">/week</span> • $1000<span className="text-base font-normal">/month</span>
            </div>
            <ul className="space-y-2 text-sm text-gray-600">
              {pricing.enterprise.features.map((feature, idx) => (
                <li key={idx} className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Customer Phone Number
          </label>
          <div className="flex">
            <input
              type="tel"
              value={newCustomerPhone}
              onChange={(e) => setNewCustomerPhone(e.target.value)}
              placeholder="+1234567890"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleNewSignup}
              disabled={!newCustomerPhone.trim() || isLoading}
              className="px-6 py-2 bg-blue-600 text-white rounded-r-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Processing...' : 'Generate Payment'}
            </button>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center mb-2">
            <Smartphone className="h-5 w-5 text-blue-600 mr-2" />
            <span className="font-medium text-blue-900">Blue Wallet Integration</span>
          </div>
          <p className="text-sm text-blue-800">
            Customers will receive Bitcoin payment QR codes via SMS. 
            Compatible with Blue Wallet and all major Bitcoin wallets.
          </p>
          <div className="mt-3 text-xs text-blue-700">
            <strong>Process:</strong> Generate Payment → Send QR Code → Customer Pays → Auto-Onboard
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;
