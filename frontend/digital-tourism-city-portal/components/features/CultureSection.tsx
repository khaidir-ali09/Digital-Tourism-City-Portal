"use client";

import { motion } from 'framer-motion';

const cultures = [
  {
    category: "Tarian",
    name: "Tari Kolosal Tradisional",
    desc: "Ekspresi gerak ritmis yang menceritakan mitologi dan epos pahlawan masa lampau.",
    image: "https://images.unsplash.com/photo-1542469950-844fb2ad20fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    category: "Upacara",
    name: "Festival Panen Raya",
    desc: "Rasa syukur kepada sang pencipta yang dirayakan dengan pawai gunungan hasil bumi.",
    image: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    category: "Kerajinan",
    name: "Membatik Kuno",
    desc: "Seni melukis kain dengan malam yang telah diakui sebagai warisan budaya dunia.",
    image: "https://images.unsplash.com/photo-1621844978809-5a10ea6ccfc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    category: "Musik",
    name: "Orkestra Gamelan",
    desc: "Alunan instrumen perkusi perunggu yang menenangkan jiwa dan mengiringi setiap ritual.",
    image: "https://images.unsplash.com/photo-1622383827014-a9b0c2a2cc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function CultureSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-sm font-bold tracking-widest text-emerald-600 uppercase mb-3"
            >
              Budaya & Tradisi
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-6"
            >
              Nafas <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">Warisan Leluhur</span>
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600"
            >
              Menyelami kekayaan tak benda yang dihidupkan kembali oleh generasi demi generasi. Saksikan langsung denyut kebudayaan murni.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <button className="px-6 py-3 border-2 border-slate-200 text-slate-700 font-bold rounded-full hover:border-emerald-500 hover:text-emerald-600 transition-colors whitespace-nowrap">
              Lihat Kalender Event
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cultures.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                <h4 className="text-xl font-bold mb-2 transition-transform duration-300 transform group-hover:-translate-y-2">
                  {item.name}
                </h4>
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
