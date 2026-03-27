"use client";

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Dynamically import the map component with SSR disabled
const Map = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full bg-slate-100 rounded-2xl animate-pulse flex items-center justify-center border-4 border-white">
      <div className="text-slate-400 font-medium">Memuat Peta Interaktif...</div>
    </div>
  )
});

export default function InteractiveMap() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 -m-32 w-96 h-96 rounded-full bg-blue-100 opacity-50 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-span-12 lg:col-span-4 mb-12 lg:mb-0"
          >
            <h2 className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">
              Jelajah Pintar
            </h2>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
              Peta Wisata Interaktif
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Cari, temukan, dan rencanakan rute perjalananmu. Visualisasikan jarak antar destinasi dan spot kuliner secara real-time.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
                <span className="text-slate-700 font-medium">Lokasi Anda Saat Ini</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                <span className="text-slate-700 font-medium">Destinasi Populer</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                <span className="text-slate-700 font-medium">Kuliner Terdekat</span>
              </div>
            </div>
            
            <button className="mt-10 px-8 py-4 bg-slate-900 text-white font-bold rounded-xl w-full hover:bg-slate-800 transition-colors shadow-lg">
              Buka Layar Penuh
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="col-span-12 lg:col-span-8"
          >
            <Map />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
