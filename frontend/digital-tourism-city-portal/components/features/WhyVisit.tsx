"use client";

import { motion } from 'framer-motion';
import { Heart, Sparkles, Compass } from 'lucide-react';

export default function WhyVisit() {
  const reasons = [
    {
      title: 'Identitas Budaya Kuat',
      desc: 'Lebih dari sekadar bangunan, kota ini memiliki jiwa yang tertanam pada tradisi warganya.',
      icon: <Heart className="w-6 h-6" />
    },
    {
      title: 'Modern & Tradisional',
      desc: 'Harmoni dari fasilitas modern dan kearifan lokal yang tidak memudar dimakan zaman.',
      icon: <Sparkles className="w-6 h-6" />
    },
    {
      title: 'Eksplorasi Tanpa Batas',
      desc: 'Dari gunung hingga pusat kota, selalu ada hal baru yang menanti untuk ditemukan.',
      icon: <Compass className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          {/* Left: Text Content & Reasons */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 lg:mb-0"
          >
            <h2 className="text-sm font-bold tracking-widest text-orange-600 uppercase mb-3">
              Why Visit This City?
            </h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              Karakter Kota yang Membisu<br />Namun <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">Bercerita Banyak</span>.
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Ini bukan sekadar destinasi liburan, ini adalah pengalaman. Rasakan bagaimana detak jantung kota ini beresonansi dengan dirimu melalui setiap langkah di jalanannya.
            </p>
            
            <dl className="space-y-6">
              {reasons.map((item, index) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  key={index} 
                  className="relative flex gap-4"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-orange-100 text-orange-600">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <dt className="text-xl font-bold text-slate-900">{item.title}</dt>
                    <dd className="mt-1 text-slate-600">{item.desc}</dd>
                  </div>
                </motion.div>
              ))}
            </dl>
          </motion.div>

          {/* Right: Images Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-200 to-amber-100 rounded-3xl transform skew-y-3 sm:skew-y-0 sm:-rotate-6"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="City Vibe" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white text-xl font-bold drop-shadow-md">
                "Sebuah harmoni kehidupan."
              </div>
            </div>
            
            {/* Floating Image Card */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-10 -left-10 w-64 h-64 rounded-2xl overflow-hidden border-8 border-white shadow-xl hidden md:block"
            >
              <img 
                src="https://images.unsplash.com/photo-1540304453527-62f979144bb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" 
                alt="Cultural detail" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
