import React from 'react';
import { useAuth } from './AuthProvider';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { LogIn, LogOut, User as UserIcon, Sprout, ShoppingCart, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const { user, profile } = useAuth();

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Check if profile exists
      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);
      
      if (!docSnap.exists()) {
        // Redirect to role selection or set default
        // For MVP, we'll let them choose in a modal if not set
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-green-600 p-1.5 rounded-lg">
              <Sprout className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">Grearn Salone</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/browse" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Browse Crops</Link>
            {profile?.role === 'farmer' && (
              <Link to="/my-listings" className="text-gray-600 hover:text-green-600 font-medium transition-colors">My Listings</Link>
            )}
            {profile?.role === 'logistics' && (
              <Link to="/deliveries" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Deliveries</Link>
            )}
            {user && (
              <Link to="/orders" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Orders</Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end hidden sm:flex">
                  <span className="text-sm font-semibold text-gray-900">{user.displayName}</span>
                  <span className="text-xs text-gray-500 capitalize">{profile?.role || 'New User'}</span>
                </div>
                <button 
                  onClick={() => signOut(auth)}
                  className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-700 transition-all shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
