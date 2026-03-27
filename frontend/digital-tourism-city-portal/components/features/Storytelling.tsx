"use client";

import { motion } from 'framer-motion';

const stories = [
  {
    id: "morning",
    title: "Morning Experience",
    subtitle: "Menyapa Mentari",
    time: "06:00 - 10:00",
    desc: "Hirup udara segar sambil berjalan di taman kota, temukan hangatnya secangkir kopi lokal dan kuliner sarapan legendaris.",
    bg: "from-sky-300 via-sky-100 to-yellow-100",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cultural",
    title: "Cultural Day",
    subtitle: "Jejak Sejarah",
    time: "10:00 - 16:00",
    desc: "Simpan memorimu dalam arsitektur bangunan bersejarah, dan rasakan magisnya tari-tarian serta seni buatan tangan.",
    bg: "from-orange-200 via-amber-100 to-stone-200",
    image: "https://images.unsplash.com/photo-1582524458853-43c2c52ec1bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "night",
    title: "Night Life",
    subtitle: "Lampu & Melodi",
    time: "18:00 - Malam",
    desc: "Ketika malam tiba, kota ini bangun kembali. Nikmati street food autentik dihiasi lampu kota yang memukau.",
    bg: "from-indigo-900 via-purple-900 to-black",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    textLight: true
  }
];

export default function Storytelling() {
  return (
    <section className="py-24 bg-slate-900 overflow-hidden text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold tracking-widest text-orange-400 uppercase mb-3"
        >
          City Storytelling
        </motion.h2>
        <motion.h3 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold mb-6"
        >
          Satu Hari Penuh <span className="text-orange-500">Kisah</span>
        </motion.h3>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-lg text-slate-400 max-w-2xl mx-auto"
        >
          Bukan sekadar itinerary, kami menawarkan pengalaman yang dirancang mengalir bak narasi indah seharian.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {stories.map((story, idx) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
              style={{ backgroundImage: `url(${story.image})` }}
            />
            
            {/* Overlay Gradient (dynamic based on time of day context) */}
            <div className={`absolute inset-0 bg-gradient-to-b opacity-80 ${story.bg} group-hover:opacity-70 transition-opacity`}></div>
            
            {/* Base Overlay for text legibility */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>

            {/* Content Container */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
              <span className="inline-block px-3 py-1 bg-black/30 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-auto self-start border border-white/20">
                {story.time}
              </span>
              
              <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                <h4 className="text-3xl font-bold mb-1 shadow-black drop-shadow-md">{story.title}</h4>
                <p className="text-sm font-semibold text-orange-300 uppercase tracking-widest mb-4">{story.subtitle}</p>
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500">
                  <p className="text-slate-100 line-clamp-3 leading-relaxed drop-shadow-sm">
                    {story.desc}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
