import React, { useState } from 'react';
import { useAuth } from './AuthProvider';
import { db } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Sprout, ShoppingCart, Truck, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const RoleSelection: React.FC = () => {
  const { user, profile, loading } = useAuth();
  const [selectedRole, setSelectedRole] = useState<'farmer' | 'buyer' | 'logistics' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading || !user || profile) return null;

  const handleCompleteProfile = async () => {
    if (!selectedRole) return;
    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        role: selectedRole,
        createdAt: new Date().toISOString(),
        rating: 5,
        ratingCount: 0
      });
      window.location.reload();
    } catch (error) {
      console.error('Error creating profile:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const roles = [
    { id: 'farmer', title: 'Farmer', icon: Sprout, desc: 'List and sell your crops directly to buyers.' },
    { id: 'buyer', title: 'Buyer', icon: ShoppingCart, desc: 'Browse and purchase fresh produce from local farmers.' },
    { id: 'logistics', title: 'Logistics', icon: Truck, desc: 'Provide delivery services for farmers and buyers.' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 overflow-hidden relative"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Grearn Salone</h2>
          <p className="text-gray-600">Choose your role to get started with the marketplace.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {roles.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id as any)}
                className={cn(
                  "flex flex-col items-center p-6 rounded-xl border-2 transition-all text-center group",
                  isSelected 
                    ? "border-green-600 bg-green-50" 
                    : "border-gray-100 hover:border-green-200 hover:bg-gray-50"
                )}
              >
                <div className={cn(
                  "p-3 rounded-full mb-4 transition-colors",
                  isSelected ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500 group-hover:bg-green-100 group-hover:text-green-600"
                )}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{role.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{role.desc}</p>
                {isSelected && (
                  <div className="mt-4 bg-green-600 rounded-full p-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          disabled={!selectedRole || isSubmitting}
          onClick={handleCompleteProfile}
          className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-green-200"
        >
          {isSubmitting ? 'Setting up...' : 'Complete Setup'}
        </button>
      </motion.div>
    </div>
  );
};
