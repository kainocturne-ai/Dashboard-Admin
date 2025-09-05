
import React from 'react';
import { Copy } from 'lucide-react';
import { Payment } from '../types';

interface PaymentModalProps {
  payment: Payment;
  onClose: () => void;
  onConfirm: (paymentId: string) => void;
  copyToClipboard: (text: string) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ payment, onClose, onConfirm, copyToClipboard }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4 animate-scale-up">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Bitcoin Payment Request</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>
        
        <div className="text-center">
          <img 
            src={payment.qrCode} 
            alt="Bitcoin QR Code" 
            className="mx-auto mb-4 border rounded-lg max-w-full"
          />
          
          <div className="space-y-2 text-sm text-left bg-gray-50 p-4 rounded-lg">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount:</span>
              <span className="font-medium text-gray-900">${payment.amount} USD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Plan:</span>
              <span className="font-medium text-gray-900 capitalize">{payment.plan.replace('_', ' ')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">BTC Address:</span>
              <div className="flex items-center">
                <span className="font-mono text-xs text-gray-700">{`${payment.blueWalletAddress.substr(0, 10)}...${payment.blueWalletAddress.slice(-5)}`}</span>
                <button
                  onClick={() => copyToClipboard(payment.blueWalletAddress)}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className={`font-medium capitalize ${
                payment.status === 'confirmed' ? 'text-green-600' : 
                payment.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
              }`}>
                {payment.status}
              </span>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-orange-50 rounded-lg text-left border border-orange-200">
            <p className="text-sm text-orange-800">
              <strong>SMS sent to customer!</strong><br/>
              This QR code has been sent to the customer's phone for payment.
            </p>
          </div>

          {payment.status === 'pending' && (
            <button
              onClick={() => onConfirm(payment.id)}
              className="mt-6 w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
              Simulate Payment Confirmation
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
