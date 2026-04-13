import React from 'react';
import { Sprout, ShoppingCart, Truck, Star, ArrowRight, ShieldCheck, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const LandingPage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 bg-[#fdfdfb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
                Empowering Sierra Leonean Farmers
              </span>
              <h1 className="text-6xl lg:text-8xl font-bold text-gray-900 leading-[0.9] tracking-tighter mb-8">
                The Future of <br />
                <span className="text-green-600">Agri-Commerce</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-xl">
                Connecting local farmers with buyers and logistics across Salone. 
                Fresh produce, fair prices, and reliable delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/browse" 
                  className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-all flex items-center justify-center gap-2 shadow-xl shadow-gray-200"
                >
                  Browse Marketplace
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <button className="bg-white text-gray-900 border-2 border-gray-100 px-8 py-4 rounded-full font-bold text-lg hover:border-green-600 transition-all">
                  How it Works
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
          <div className="relative w-full h-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-100 rounded-full blur-3xl opacity-50"
            />
            <motion.img 
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              src="https://picsum.photos/seed/farming/1200/1200" 
              alt="Farming"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[700px] object-cover rounded-[100px] shadow-2xl rotate-6"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Sprout, title: "For Farmers", desc: "List your crops, set your prices, and reach thousands of buyers across the country.", color: "bg-green-50 text-green-600" },
              { icon: ShoppingCart, title: "For Buyers", desc: "Access fresh, organic produce directly from the source with transparent pricing.", color: "bg-blue-50 text-blue-600" },
              { icon: Truck, title: "For Logistics", desc: "Join our delivery network and help move produce from farms to tables efficiently.", color: "bg-orange-50 text-orange-600" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[40px] border border-gray-50 bg-gray-50/50 hover:bg-white hover:shadow-2xl hover:shadow-gray-100 transition-all duration-300"
              >
                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Grearn Salone?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Building trust in the agricultural value chain through technology.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Secure Payments", desc: "Payments are held in escrow until delivery is confirmed." },
              { icon: Star, title: "Rating System", desc: "Every user is rated to ensure high quality and reliability." },
              { icon: Globe, title: "Nationwide Reach", desc: "Connecting all 16 districts of Sierra Leone." },
              { icon: Zap, title: "Real-time Updates", desc: "Track your orders and deliveries in real-time." }
            ].map((item, i) => (
              <div key={i} className="text-center p-6">
                <item.icon className="w-10 h-10 text-green-500 mx-auto mb-6" />
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
