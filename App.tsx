
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Customer, Payment, Pricing, Stats } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import PaymentList from './components/PaymentList';
import SignupForm from './components/SignupForm';
import PaymentModal from './components/PaymentModal';
import LoadingOverlay from './components/LoadingOverlay';

// Pricing structure
const PRICING: Pricing = {
  unlimited: {
    weekly: 100,
    monthly: 375,
    name: "Unlimited Plan",
    features: ["Unlimited Landing Pages", "Unlimited Phone Numbers", "SMS Automation", "ChatBot Integration"]
  },
  enterprise: {
    weekly: 300,
    monthly: 1000,
    name: "Enterprise Plan", 
    features: ["Everything in Unlimited", "Priority Support", "Custom Integration", "Advanced Analytics", "Dedicated Account Manager"]
  }
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [newCustomerPhone, setNewCustomerPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<'unlimited' | 'enterprise'>('unlimited');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentPayment, setCurrentPayment] = useState<Payment | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // --- Local fallback functions for demo ---

  const generateQRCode = (address: string, amount: number): string => {
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="250" height="250" xmlns="http://www.w3.org/2000/svg">
        <rect width="250" height="250" fill="white"/>
        <rect x="25" y="25" width="200" height="200" fill="#f8f9fa" stroke="#dee2e6" stroke-width="2"/>
        <circle cx="125" cy="100" r="30" fill="#fd7e14"/>
        <text x="125" y="110" text-anchor="middle" font-size="16" font-weight="bold" fill="white">₿</text>
        <text x="125" y="140" text-anchor="middle" font-size="12" fill="#495057">Bitcoin Payment</text>
        <text x="125" y="160" text-anchor="middle" font-size="14" font-weight="bold" fill="#212529">$${amount} USD</text>
        <text x="125" y="180" text-anchor="middle" font-size="10" fill="#6c757d">Blue Wallet Compatible</text>
        <text x="125" y="200" text-anchor="middle" font-size="8" fill="#6c757d">Scan with Blue Wallet App</text>
        <rect x="40" y="210" width="170" height="20" fill="#e9ecef" rx="10"/>
        <text x="125" y="223" text-anchor="middle" font-size="8" fill="#495057">Payment expires in 30 minutes</text>
      </svg>
    `)}`;
  };
  
  const createLocalPayment = (phone: string, plan: 'unlimited' | 'enterprise', period: 'weekly' | 'monthly'): Payment => {
    const amount = PRICING[plan][period];
    const bitcoinAddress = "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh";
    
    const payment: Payment = {
      id: `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      customerId: `customer_${phone}_${Date.now()}`,
      customerPhone: phone,
      amount,
      plan: `${plan}_${period}`,
      blueWalletAddress: bitcoinAddress,
      qrCode: generateQRCode(bitcoinAddress, amount),
      status: 'pending',
      timestamp: new Date(),
      onboardingTriggered: false
    };
    
    setPayments(prev => [...prev, payment]);
    setCurrentPayment(payment);
    setShowPaymentModal(true);
    return payment;
  };

  const confirmLocalPayment = useCallback((paymentId: string) => {
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) return;

    setPayments(prev => prev.map(p => 
      p.id === paymentId ? { ...p, status: 'confirmed', onboardingTriggered: true } : p
    ));

    if (currentPayment && currentPayment.id === paymentId) {
      setCurrentPayment(p => p ? {...p, status: 'confirmed', onboardingTriggered: true} : null);
    }
    
    const newCustomer: Customer = {
      id: payment.customerId,
      phone: payment.customerPhone,
      name: `Customer ${payment.customerPhone.slice(-4)}`,
      plan: payment.plan.includes('enterprise') ? 'enterprise' : 'unlimited',
      status: 'onboarding',
      paidAmount: payment.amount,
      startDate: new Date(),
      dedicatedNumbers: [],
      landingPages: [],
      chatbot: {
        id: `bot_${Date.now()}`,
        customerId: payment.customerId,
        name: 'SMS Assistant',
        phoneNumber: '',
        status: 'configuring',
        responses: 0,
        createdAt: new Date()
      }
    };
    
    const baseNumbers = ['+15551000', '+15552000', '+15553000', '+15554000', '+15555000'];
    const count = newCustomer.plan === 'enterprise' ? 4 : 2;
    newCustomer.dedicatedNumbers = baseNumbers.slice(0, count).map(base => `${base}${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`);

    const domains = ['premium-leads.com', 'conversion-pro.net', 'elite-capture.io'];
    const subdomain = `client${Date.now().toString().slice(-6)}`;
    newCustomer.landingPages = [{
      id: `page_${Date.now()}`,
      customerId: newCustomer.id,
      domain: `${subdomain}.${domains[Math.floor(Math.random() * domains.length)]}`,
      template: 'High-Converting Lead Capture',
      status: 'deployed',
      createdAt: new Date()
    }];

    newCustomer.chatbot.phoneNumber = newCustomer.dedicatedNumbers[0];
    newCustomer.chatbot.status = 'active';

    setCustomers(prev => [...prev, newCustomer]);

    setTimeout(() => {
      setCustomers(prev => prev.map(c => 
        c.id === newCustomer.id ? { ...c, status: 'active' } : c
      ));
      showToast('Customer onboarded and services activated!');
    }, 2000);
  }, [payments, currentPayment]);


  // --- API Functions (with local fallback) ---
  
  const api = {
    createPayment: async (phone: string, plan: 'unlimited' | 'enterprise', period: 'weekly' | 'monthly') => {
      setIsLoading(true);
      try {
        // This is a mock API call that will fail and trigger the catch block.
        const response = await fetch('/api/create-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone, plan, period })
        });
        if (!response.ok) throw new Error('Failed to create payment');
        const payment = await response.json();
        setPayments(prev => [...prev, payment]);
        setCurrentPayment(payment);
        setShowPaymentModal(true);
      } catch (error) {
        console.error('Payment creation failed, using local fallback:', error);
        createLocalPayment(phone, plan, period);
      } finally {
        setIsLoading(false);
      }
    },
    confirmPayment: async (paymentId: string) => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/confirm-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ paymentId })
        });
        if (!response.ok) throw new Error('Failed to confirm payment');
        await response.json();
        confirmLocalPayment(paymentId);
      } catch (error) {
        console.error('Payment confirmation failed, using local fallback:', error);
        confirmLocalPayment(paymentId);
      } finally {
        setIsLoading(false);
      }
    },
    getCustomers: async () => {
       // Using local data for demo
    },
    getPayments: async () => {
       // Using local data for demo
    }
  };

  const handleNewSignup = async () => {
    if (!newCustomerPhone.trim()) return;
    await api.createPayment(newCustomerPhone, selectedPlan, 'weekly');
    setNewCustomerPhone('');
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Address copied to clipboard!');
    });
  };

  const stats: Stats = useMemo(() => ({
    totalRevenue: customers.reduce((sum, c) => sum + c.paidAmount, 0),
    activeCustomers: customers.filter(c => c.status === 'active').length,
    totalLandingPages: customers.reduce((sum, c) => sum + c.landingPages.length, 0),
    totalPhoneNumbers: customers.reduce((sum, c) => sum + c.dedicatedNumbers.length, 0),
    pendingPayments: payments.filter(p => p.status === 'pending').length
  }), [customers, payments]);

  useEffect(() => {
    // Initial data fetch simulation
    api.getCustomers();
    api.getPayments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard stats={stats} customers={customers} />;
      case 'customers':
        return <CustomerList customers={customers} />;
      case 'payments':
        return <PaymentList payments={payments} stats={stats} onConfirmPayment={api.confirmPayment} />;
      case 'signup':
        return (
          <SignupForm
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
            pricing={PRICING}
            newCustomerPhone={newCustomerPhone}
            setNewCustomerPhone={setNewCustomerPhone}
            handleNewSignup={handleNewSignup}
            isLoading={isLoading}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <Header stats={stats} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex space-x-1 border-b border-gray-200">
          {['dashboard', 'customers', 'payments', 'signup'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium capitalize text-sm transition-colors ${
                activeTab === tab 
                  ? 'border-b-2 border-blue-600 text-blue-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        {renderContent()}
      </main>

      {showPaymentModal && currentPayment && (
        <PaymentModal
          payment={currentPayment}
          onClose={() => setShowPaymentModal(false)}
          onConfirm={api.confirmPayment}
          copyToClipboard={copyToClipboard}
        />
      )}
      
      {isLoading && <LoadingOverlay />}

      {toastMessage && (
        <div className="fixed bottom-5 right-5 bg-gray-900 text-white py-2 px-4 rounded-lg shadow-lg animate-fade-in-out">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;
