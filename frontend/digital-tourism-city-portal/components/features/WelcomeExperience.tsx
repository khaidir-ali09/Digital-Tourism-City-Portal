"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const interests = [
  { id: 'budaya', label: 'Budaya & Tradisi', icon: '🎭', color: 'bg-orange-500' },
  { id: 'kuliner', label: 'Kuliner', icon: '🍜', color: 'bg-red-500' },
  { id: 'alam', label: 'Alam', icon: '🏔️', color: 'bg-green-500' },
  { id: 'modern', label: 'Modern & Kota', icon: '🏙️', color: 'bg-blue-500' },
];

export default function WelcomeExperience() {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    // Check if user has already set an interest
    const savedInterest = localStorage.getItem('user_interest');
    if (!savedInterest) {
      setIsVisible(true);
    }
  }, []);

  const handleSelect = (id: string) => {
    localStorage.setItem('user_interest', id);
    setIsVisible(false);
    // You could also trigger a context update or API call here
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Selamat Datang di Portal Kota!</h2>
              <p className="text-slate-600">Pilih minat utamamu untuk mendapatkan rekomendasi personal dari kami.</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {interests.map((interest) => (
                <button
                  key={interest.id}
                  onClick={() => handleSelect(interest.id)}
                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 border-transparent hover:border-${interest.color.split('-')[1]}-500 transition-all group ${interest.color} bg-opacity-10 hover:bg-opacity-20`}
                >
                  <span className="text-5xl mb-3 transform group-hover:scale-110 transition-transform">
                    {interest.icon}
                  </span>
                  <span className="font-semibold text-slate-700">
                    {interest.label}
                  </span>
                </button>
              ))}
            </div>
            
            <div className="mt-8 text-center text-sm text-slate-400">
              Pengalaman eksplorasi kustomisasi cerdas (Dynamic Recommendation) akan aktif berdasarkan pilihan ini.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
