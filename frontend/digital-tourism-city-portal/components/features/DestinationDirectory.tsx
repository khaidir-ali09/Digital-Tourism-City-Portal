"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Ticket, ExternalLink, Heart } from 'lucide-react';

const categories = ["Alam", "Budaya", "Religi", "Modern"];

const destinations = [
  {
    id: 1,
    name: "Taman Nasional Hutan Raya",
    category: "Alam",
    desc: "Kawasan konservasi alam dengan ratusan flora dan fauna endemik. Cocok untuk hiking ringan.",
    ticket: "Rp 25.000",
    hours: "06:00 - 17:00",
    image: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Keraton Kasepuhan",
    category: "Budaya",
    desc: "Istana kesultanan bersejarah dengan arsitektur perpaduan Jawa, Tiongkok, dan Eropa.",
    ticket: "Rp 50.000",
    hours: "08:00 - 16:00",
    image: "https://images.unsplash.com/photo-1596404983057-0a1fb82e9b01?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Masjid Agung Kesultanan",
    category: "Religi",
    desc: "Pusat ibadah dengan nilai historis tinggi, sering dikunjungi peziarah dari berbagai daerah.",
    ticket: "Gratis",
    hours: "24 Jam",
    image: "https://images.unsplash.com/photo-1564507004663-b6dfb3c824d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Skydeck City Tower",
    category: "Modern",
    desc: "Menara pandang tertinggi di kota, menawarkan pemandangan 360 derajat terutama saat matahari terbenam.",
    ticket: "Rp 150.000",
    hours: "10:00 - 22:00",
    image: "https://images.unsplash.com/photo-1473881474261-715ecda083d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Bukit Bintang",
    category: "Alam",
    desc: "Spot terbaik menikmati citylight dari ketinggian dengan udara malam yang sejuk.",
    ticket: "Rp 10.000",
    hours: "15:00 - 23:00",
    image: "https://images.unsplash.com/photo-1444491741275-3747c53c99b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Museum Seni Kontemporer",
    category: "Modern",
    desc: "Galeri seni interaktif labirin kaca dan pameran cahaya ilusi optik.",
    ticket: "Rp 75.000",
    hours: "09:00 - 20:00",
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function DestinationDirectory() {
  const [activeTab, setActiveTab] = useState("Alam");

  const filteredItems = destinations.filter(item => item.category === activeTab);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3"
          >
            Destinasi Pilihan
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6"
          >
            Satu Kota, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">Ribuan Pengalaman</span>
          </motion.h3>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-all ${
                activeTab === cat 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/40 transform scale-105' 
                  : 'bg-slate-50 text-slate-500 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-slate-100 group flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-4 py-1.5 text-xs font-bold text-blue-600">
                    {item.category}
                  </div>
                  <button className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-slate-400 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <h4 className="text-2xl font-bold text-slate-900 mb-3">{item.name}</h4>
                  <p className="text-slate-600 mb-6 text-sm leading-relaxed flex-1">
                    {item.desc}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center text-sm text-slate-500">
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 mr-3">
                        <Clock className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-slate-700">{item.hours}</span>
                    </div>
                    <div className="flex items-center text-sm text-slate-500">
                      <div className="w-8 h-8 rounded-full bg-cyan-50 flex items-center justify-center text-cyan-500 mr-3">
                        <Ticket className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-slate-700">{item.ticket}</span>
                    </div>
                  </div>
                  
                  <button className="w-full py-4 rounded-xl bg-slate-900 text-white font-bold text-sm tracking-wide hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 group-hover:shadow-lg">
                    Detail Lokasi <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
