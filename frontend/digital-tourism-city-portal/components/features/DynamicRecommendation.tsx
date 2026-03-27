"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

const recommendationsData: any = {
  budaya: [
    { name: "Museum Keris Nusantara", type: "Budaya", img: "https://images.unsplash.com/photo-1590432130324-469b7fbbde0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Pertunjukan Sendratari", type: "Event", img: "https://images.unsplash.com/photo-1563804829761-12c820d82939?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Kampung Batik", type: "Kriya", img: "https://images.unsplash.com/photo-1605333334812-78d102e3b97b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
  ],
  kuliner: [
    { name: "Pasar Malam Pecinan", type: "Street Food", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Kopi Klotok Legendaris", type: "Minuman", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Gudeg Sentra", type: "Makanan Berat", img: "https://images.unsplash.com/photo-1596707323565-5eb7bb649c69?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
  ],
  alam: [
    { name: "Gunung Berapi Purba", type: "Pendakian", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Pantai Karang Bolong", type: "Pesona Bahari", img: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Resor Hutan Pinus", type: "Glamping", img: "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
  ],
  modern: [
    { name: "Pusat Perbelanjaan Elite", type: "Shopping", img: "https://images.unsplash.com/photo-1567449303078-57ad995bd3fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Cafe Rooftop Kekinian", type: "Lifestyle", img: "https://images.unsplash.com/photo-1555529902-5261145633bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
    { name: "Distrik Bisnis Internasional", type: "Arsitektur Modern", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" }
  ]
};

export default function DynamicRecommendation() {
  const [interest, setInterest] = useState<string | null>(null);

  useEffect(() => {
    // Dynamic recommendation engine fetches from local preference
    const saved = localStorage.getItem('user_interest');
    if (saved && recommendationsData[saved]) {
      setInterest(saved);
    } else {
      setInterest('budaya'); // fallback
    }
  }, []);

  if (!interest) return null;

  const items = recommendationsData[interest];

  const interestLabels: Record<string, string> = {
    budaya: "Seni & Tradisi",
    kuliner: "Petualangan Rasa",
    alam: "Eksplorasi Alam",
    modern: "Gaya Hidup Modern"
  };

  return (
    <section className="py-24 bg-white overflow-hidden relative border-t-8 border-orange-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="text-orange-500 w-5 h-5 animate-pulse" />
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-sm font-bold tracking-widest text-orange-600 uppercase"
              >
                Dipersonalisasi Untukmu
              </motion.h2>
            </div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6"
            >
              Karena Kamu Menyukai <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500 capitalize">{interestLabels[interest]}</span>
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 max-w-2xl"
            >
              Engine cerdas kami menyesuaikan rekomendasi ini khusus berdasarkan pilihan awalmu saat pertama datang ke portal ini.
            </motion.p>
          </div>
          <button className="flex items-center gap-2 text-orange-600 font-bold hover:text-orange-500 transition-colors group whitespace-nowrap">
            Ganti Minat <ArrowRight className="w-4 h-4 group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="group cursor-pointer"
            >
              <div className="relative h-72 rounded-3xl overflow-hidden mb-6 shadow-xl">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest text-orange-500 uppercase mb-2 block">{item.type}</span>
                <h4 className="text-2xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{item.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
