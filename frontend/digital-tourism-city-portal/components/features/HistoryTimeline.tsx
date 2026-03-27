"use client";

import { motion } from 'framer-motion';

const histories = [
  {
    year: "1527",
    title: "Awal Mula Kota",
    desc: "Berdirinya pelabuhan strategis yang menjadi pusat perdagangan rempah-rempah internasional.",
    image: "https://images.unsplash.com/photo-1599305141697-393f938a16db?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    year: "1800s",
    title: "Era Kolonial",
    desc: "Pembangunan infrastruktur besar-besaran, menyisakan arsitektur Eropa klasik di jantung kota tua.",
    image: "https://images.unsplash.com/photo-1582531634563-3dc4002fae8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    year: "1945",
    title: "Saksi Kemerdekaan",
    desc: "Menjadi tempat bersejarah dimana proklamasi dikumandangkan, mengawali era kebebasan bangsa.",
    image: "https://images.unsplash.com/photo-1549887702-8a9d0233496c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  },
  {
    year: "Modern",
    title: "Metropolitan Global",
    desc: "Bermetamorfosis menjadi pusat bisnis, teknologi, dan kebudayaan yang dinamis.",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
  }
];

export default function HistoryTimeline() {
  return (
    <section className="py-24 bg-stone-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-stone-500 uppercase mb-3"
          >
            Sejarah Kota
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-stone-900 mb-6"
          >
            Lorong Waktu <span className="text-orange-600">Peradaban</span>
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-stone-600 max-w-2xl mx-auto"
          >
            Menyusuri lembaran sejarah dari masa ke masa yang membentuk karakter kota ini hingga menjadi seperti yang kamu lihat sekarang.
          </motion.p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-orange-200 hidden md:block rounded-full"></div>

          <div className="space-y-12 md:space-y-0 relative text-stone-800">
            {histories.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white bg-orange-500 shadow-xl hidden md:block z-10"></div>

                  {/* Content Empty Half */}
                  <div className="hidden md:block md:w-1/2"></div>
                  
                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 px-4 md:px-12 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                    <div className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow border border-stone-100 group">
                      <div className="flex flex-col gap-4">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="w-full h-48 object-cover rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
                        />
                        <div>
                          <span className="inline-block px-3 py-1 bg-orange-100 text-orange-800 text-2xl font-black rounded-lg mb-4">
                            {item.year}
                          </span>
                          <h4 className="text-2xl font-bold mb-2 text-stone-900">{item.title}</h4>
                          <p className="text-stone-600 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
