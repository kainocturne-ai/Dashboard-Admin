
import React from 'react';
import { Globe } from 'lucide-react';
import { Stats } from '../types';

interface HeaderProps {
  stats: Stats;
}

const StatCard: React.FC<{ label: string; value: string | number; color: string }> = ({ label, value, color }) => (
  <div className="text-center">
    <div className={`text-xl font-bold ${color}`}>{value}</div>
    <div className="text-sm text-gray-500">{label}</div>
  </div>
);

const Header: React.FC<HeaderProps> = ({ stats }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Globe className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">Unlimited Platform</h1>
          </div>
          <div className="hidden sm:flex space-x-6">
            <StatCard label="Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} color="text-green-600" />
            <StatCard label="Customers" value={stats.activeCustomers} color="text-blue-600" />
            <StatCard label="Landing Pages" value={stats.totalLandingPages} color="text-purple-600" />
            <StatCard label="Phone Numbers" value={stats.totalPhoneNumbers} color="text-orange-600" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
