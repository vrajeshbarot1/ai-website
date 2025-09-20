export interface User {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'pro' | 'team';
  subscriptionId?: string;
  razorpayCustomerId?: string;
  subscriptionStatus?: 'active' | 'cancelled' | 'expired';
  subscriptionEndDate?: Date;
  createdAt: Date;
}

export interface PaymentData {
  id: string;
  userId: string;
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
  plan: 'pro' | 'team';
  amount: number;
  currency: string;
  status: 'success' | 'failed' | 'pending';
  createdAt: Date;
}