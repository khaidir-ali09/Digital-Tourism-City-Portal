"use client";

import { motion } from 'framer-motion';
import { MapPin, Utensils, CalendarDays, Building2 } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  delay?: number;
}

function StatItem({ icon, value, label, delay = 0 }: StatItemProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center justify-center p-8 bg-white/70 backdrop-blur-lg border border-white shadow-xl rounded-3xl"
    >
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-50 text-orange-600 flex items-center justify-center mb-4 shadow-inner">
        {icon}
      </div>
      <h3 className="text-4xl font-black text-slate-800 tracking-tight mb-2">{value}</h3>
      <p className="text-slate-500 font-medium uppercase tracking-wider text-sm">{label}</p>
    </motion.div>
  );
}

export default function HighlightStats() {
  // In a real scenario, these stats could be fetched natively or computed
  const stats = [
    { icon: <MapPin className="w-8 h-8"/>, value: "120+", label: "Destinasi Wisata" },
    { icon: <Utensils className="w-8 h-8"/>, value: "350+", label: "Spot Kuliner" },
    { icon: <CalendarDays className="w-8 h-8"/>, value: "48", label: "Event Tahunan" },
    { icon: <Building2 className="w-8 h-8"/>, value: "15", label: "Smart Facilities" },
  ];

  return (
    <section className="py-20 bg-slate-50 relative z-20 -mt-10 rounded-t-[3rem] px-4 shadow-[0_-20px_40px_rgba(0,0,0,0.05)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Nadi Kota dalam Angka
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto"
          >
            Satu kota dengan ribuan cerita yang siap kamu telusuri. Temukan pengalaman tak terlupakan di setiap sudutnya.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatItem 
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={index * 0.15}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
