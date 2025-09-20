import { useState, useEffect } from 'react';
import { User } from '../types/User';

// Mock authentication hook - replace with your actual auth implementation
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading user data
    const timer = setTimeout(() => {
      // Mock user data - replace with actual auth logic
      const mockUser: User = {
        id: 'user_123',
        email: 'user@example.com',
        name: 'John Doe',
        plan: 'free',
        createdAt: new Date()
      };
      setUser(mockUser);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const login = async (email: string, password: string) => {
    // Implement login logic
    console.log('Login:', email, password);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUserPlan = (plan: 'free' | 'pro' | 'team', subscriptionData?: any) => {
    if (user) {
      setUser({
        ...user,
        plan,
        ...subscriptionData
      });
    }
  };

  return {
    user,
    loading,
    login,
    logout,
    updateUserPlan,
    isAuthenticated: !!user,
    isPro: user?.plan === 'pro',
    isTeam: user?.plan === 'team',
    isPremium: user?.plan === 'pro' || user?.plan === 'team'
  };
};