
import React from 'react';
import { Payment, Stats } from '../types';

interface PaymentListProps {
  payments: Payment[];
  stats: Stats;
  onConfirmPayment: (paymentId: string) => void;
}

const statusClasses: { [key: string]: string } = {
  confirmed: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  expired: 'bg-red-100 text-red-800',
};

const planClasses: { [key: string]: string } = {
  enterprise: 'bg-purple-100 text-purple-800',
  unlimited: 'bg-blue-100 text-blue-800',
};

const PaymentList: React.FC<PaymentListProps> = ({ payments, stats, onConfirmPayment }) => {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Bitcoin Payments</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Pending:</span>
            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded-full font-medium">
              {stats.pendingPayments}
            </span>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{payment.customerPhone}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                    payment.plan.includes('enterprise') ? planClasses.enterprise : planClasses.unlimited
                  }`}>
                    {payment.plan.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-sm text-gray-900">${payment.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusClasses[payment.status]}`}>
                    {payment.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {payment.status === 'pending' && (
                    <button
                      onClick={() => onConfirmPayment(payment.id)}
                      className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                    >
                      Confirm Payment
                    </button>
                  )}
                  {payment.status === 'confirmed' && payment.onboardingTriggered && (
                    <span className="text-green-600 text-sm font-medium">Onboarded</span>
                  )}
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
                <tr>
                    <td colSpan={5} className="text-center py-10 text-gray-500">No payments found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentList;
