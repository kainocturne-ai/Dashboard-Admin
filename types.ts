
export interface Customer {
  id: string;
  phone: string;
  name: string;
  plan: 'unlimited' | 'enterprise';
  status: 'active' | 'pending' | 'onboarding';
  paidAmount: number;
  startDate: Date;
  dedicatedNumbers: string[];
  landingPages: LandingPage[];
  chatbot: ChatBot;
}

export interface LandingPage {
  id: string;
  customerId: string;
  domain: string;
  template: string;
  status: 'active' | 'building' | 'deployed';
  createdAt: Date;
}

export interface ChatBot {
  id: string;
  customerId: string;
  name: string;
  phoneNumber: string;
  status: 'active' | 'configuring';
  responses: number;
  createdAt: Date;
}

export interface Payment {
  id: string;
  customerId: string;
  customerPhone: string;
  amount: number;
  plan: string;
  blueWalletAddress: string;
  qrCode: string;
  status: 'pending' | 'confirmed' | 'expired';
  timestamp: Date;
  onboardingTriggered: boolean;
}

export interface PricingPlan {
  weekly: number;
  monthly: number;
  name: string;
  features: string[];
}

export interface Pricing {
  unlimited: PricingPlan;
  enterprise: PricingPlan;
}

export interface Stats {
  totalRevenue: number;
  activeCustomers: number;
  totalLandingPages: number;
  totalPhoneNumbers: number;
  pendingPayments: number;
}
