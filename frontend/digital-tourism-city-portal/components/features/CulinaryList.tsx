"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Banknote } from 'lucide-react';

const categories = ["Semua", "Makanan Berat", "Jajanan", "Minuman"];

const culinaryItems = [
  {
    id: 1,
    name: "Sate Maranggi Authentic",
    category: "Makanan Berat",
    price: "Rp 35.000 - 50.000",
    location: "Pusat Kota Lama",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Kopi Arang Tradisional",
    category: "Minuman",
    price: "Rp 15.000 - 25.000",
    location: "Jalan Malioboro Angkringan",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Kue Putu Bambu",
    category: "Jajanan",
    price: "Rp 10.000 / porsi",
    location: "Pasar Beringharjo",
    image: "https://images.unsplash.com/photo-1626082929532-68b2014b2169?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Gudeg Manggar Spesial",
    category: "Makanan Berat",
    price: "Rp 40.000 - 65.000",
    location: "Wijilan",
    image: "https://images.unsplash.com/photo-1604908176997-125f25bc6f3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Wedang Ronde Jahe",
    category: "Minuman",
    price: "Rp 12.000",
    location: "Alun-Alun Selatan",
    image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Leker Crispy 99",
    category: "Jajanan",
    price: "Rp 5.000 - 15.000",
    location: "Depan SMA 1",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function CulinaryList() {
  const [activeTab, setActiveTab] = useState("Semua");

  const filteredItems = activeTab === "Semua"
    ? culinaryItems
    : culinaryItems.filter(item => item.category === activeTab);

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-red-500 uppercase mb-3"
          >
            Kuliner Khas
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6"
          >
            Cita Rasa <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Otentik</span>
          </motion.h3>
        </div>

        {/* Filters */}
        <div className="flex flex-wrapjustify-center gap-3 mb-12 overflow-x-auto pb-4 scrollbar-hide w-full" style={{ justifyContent: 'center' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all whitespace-nowrap ${activeTab === cat
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-red-300 hover:text-red-500'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow border border-slate-100 group"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-slate-800 shadow-sm">
                    {item.category}
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-bold text-slate-900 mb-4">{item.name}</h4>

                  <div className="space-y-3">
                    <div className="flex items-center text-slate-500 text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-red-500" />
                      {item.location}
                    </div>
                    <div className="flex items-center text-slate-500 text-sm">
                      <Banknote className="w-4 h-4 mr-2 text-green-500" />
                      {item.price}
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center">
                    <button className="text-red-500 font-semibold text-sm hover:text-red-600 transition-colors">
                      Lihat Detail
                    </button>
                    <button className="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 flex items-center justify-center transition-colors">
                      <span className="text-slate-400 hover:text-red-500">♥</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
