
import React from 'react';
import { Globe, Phone, MessageSquare, User } from 'lucide-react';
import { Stats, Customer } from '../types';

interface DashboardProps {
  stats: Stats;
  customers: Customer[];
}

const Dashboard: React.FC<DashboardProps> = ({ stats, customers }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Revenue Overview</h3>
        <div className="text-3xl font-bold text-green-600 mb-2">
          ${stats.totalRevenue.toLocaleString()}
        </div>
        <div className="text-sm text-gray-500 mb-4">Total Bitcoin payments received</div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Unlimited Plan</span>
            <span className="font-medium text-gray-800">${customers.filter(c => c.plan === 'unlimited').reduce((sum, c) => sum + c.paidAmount, 0).toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Enterprise Plan</span>
            <span className="font-medium text-gray-800">${customers.filter(c => c.plan === 'enterprise').reduce((sum, c) => sum + c.paidAmount, 0).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Platform Usage</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-gray-600">
              <Globe className="h-5 w-5 text-blue-500 mr-2" />
              <span>Landing Pages</span>
            </div>
            <span className="font-bold text-gray-800">{stats.totalLandingPages}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-gray-600">
              <Phone className="h-5 w-5 text-green-500 mr-2" />
              <span>Phone Numbers</span>
            </div>
            <span className="font-bold text-gray-800">{stats.totalPhoneNumbers}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-gray-600">
              <MessageSquare className="h-5 w-5 text-purple-500 mr-2" />
              <span>Active ChatBots</span>
            </div>
            <span className="font-bold text-gray-800">{customers.filter(c => c.chatbot.status === 'active').length}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Recent Activity</h3>
        <div className="space-y-3">
          {customers.slice(-5).reverse().map((customer) => (
            <div key={customer.id} className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {customer.name}
                </p>
                <p className="text-sm text-gray-500">
                  {customer.plan} plan activated
                </p>
              </div>
              <div className="text-sm text-gray-400">
                {customer.startDate.toLocaleDateString()}
              </div>
            </div>
          ))}
          {customers.length === 0 && <p className="text-sm text-gray-500">No recent customer activity.</p>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
