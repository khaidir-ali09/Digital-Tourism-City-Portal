"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Calendar, Wallet, CheckCircle2, Navigation, ArrowRight, Loader2 } from 'lucide-react';

export default function TripPlanner() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const [formData, setFormData] = useState({
    duration: '',
    interest: '',
    budget: ''
  });

  const generateItinerary = () => {
    setIsGenerating(true);
    // Simulate API delay
    setTimeout(() => {
      setIsGenerating(false);
      setResult({
        title: `Eksplorasi ${formData.interest} selama ${formData.duration}`,
        cost: formData.budget,
        days: Array.from({ length: parseInt(formData.duration.charAt(0)) || 2 }).map((_, i) => ({
          day: i + 1,
          places: [
            { time: "09:00", name: "Landmark Bersejarah", type: "Budaya" },
            { time: "12:00", name: "Restoran Lokal Autentik", type: "Kuliner" },
            { time: "15:00", name: "Taman Rekreasi Kota", type: "Hiburan" }
          ]
        }))
      });
      setStep(4);
    }, 2500);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else generateItinerary();
  };

  return (
    <section className="py-24 bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-32 opacity-10 blur-3xl rounded-full bg-indigo-500"></div>
      <div className="absolute bottom-0 left-0 p-32 opacity-10 blur-3xl rounded-full bg-blue-500"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 bg-indigo-600/30 backdrop-blur-xl rounded-2xl mx-auto flex items-center justify-center mb-6 border border-indigo-400/30 shadow-[0_0_30px_rgba(79,70,229,0.3)]"
          >
            <Plane className="w-10 h-10 text-indigo-300" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-md">
            AI Magic Trip Planner
          </h2>
          <p className="text-indigo-200 text-lg max-w-2xl mx-auto">
            Beritahu kami referensi perjalananmu, dan engine cerdas kami akan menyusun itinerary sempurna yang dipersonalisasi khusus untukmu.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative min-h-[400px]">
          
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div 
                key="generating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <Loader2 className="w-16 h-16 text-indigo-400 animate-spin mb-6" />
                <h3 className="text-2xl font-bold mb-2">Meracik Itinerary Terbaik...</h3>
                <p className="text-indigo-300 animate-pulse">Menghitung rute, jam buka, dan estimasi biaya.</p>
              </motion.div>
            ) : step < 4 ? (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex flex-col h-full"
              >
                {/* Step Indicators */}
                <div className="flex items-center gap-4 mb-10 w-full justify-center">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors ${
                        step >= s ? 'bg-indigo-500 border-indigo-400 text-white' : 'bg-transparent border-white/20 text-white/50'
                      }`}>
                        {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form Content */}
                <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full">
                  {step === 1 && (
                    <div className="text-center">
                      <h3 className="text-2xl font-bold mb-8 flex items-center justify-center gap-3">
                        <Calendar className="text-indigo-400" /> Berapa lama kamu akan tinggal?
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        {['1 Hari (City Tour)', '2 Hari 1 Malam', '3 Hari 2 Malam', 'Lebih dari 3 Hari'].map(opt => (
                          <button 
                            key={opt}
                            onClick={() => setFormData({...formData, duration: opt})}
                            className={`p-4 rounded-2xl border-2 transition-all ${
                              formData.duration === opt 
                                ? 'bg-indigo-600 border-indigo-400 transform scale-105' 
                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="text-center">
                      <h3 className="text-2xl font-bold mb-8 flex items-center justify-center gap-3">
                        <Navigation className="text-indigo-400" /> Apa fokus utama liburanmu?
                      </h3>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                          { id: 'Nyantai & Alam', icon: '🍃' },
                          { id: 'Budaya & Sejarah', icon: '🏛️' },
                          { id: 'Kuliner & Belanja', icon: '🍜' },
                          { id: 'Kekinian & Modern', icon: '📸' }
                        ].map(opt => (
                          <button 
                            key={opt.id}
                            onClick={() => setFormData({...formData, interest: opt.id})}
                            className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                              formData.interest === opt.id 
                                ? 'bg-indigo-600 border-indigo-400 transform scale-105' 
                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                          >
                            <span className="text-3xl">{opt.icon}</span>
                            <span className="text-sm font-semibold">{opt.id}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="text-center">
                      <h3 className="text-2xl font-bold mb-8 flex items-center justify-center gap-3">
                        <Wallet className="text-indigo-400" /> Bagaimana dengan perkiraan budget?
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {['Backpacker (Hemat)', 'Menengah (Standar)', 'Luxury (Mewah)'].map(opt => (
                          <button 
                            key={opt}
                            onClick={() => setFormData({...formData, budget: opt})}
                            className={`p-4 rounded-2xl border-2 transition-all ${
                              formData.budget === opt 
                                ? 'bg-indigo-600 border-indigo-400 transform scale-105' 
                                : 'bg-white/5 border-white/10 hover:bg-white/10'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation */}
                <div className="mt-12 flex items-center justify-between">
                  <button 
                    onClick={() => setStep(step - 1)}
                    className={`px-6 py-3 font-medium text-indigo-300 hover:text-white transition-colors ${step === 1 ? 'invisible' : ''}`}
                  >
                    Kembali
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={(step === 1 && !formData.duration) || (step === 2 && !formData.interest) || (step === 3 && !formData.budget)}
                    className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-3 rounded-xl font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {step === 3 ? 'Generate Itinerary' : 'Selanjutnya'}
                    {step < 3 && <ArrowRight className="w-5 h-5" />}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-left"
              >
                <div className="flex justify-between items-start mb-8 pb-8 border-b border-white/10">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2">{result.title}</h3>
                    <p className="text-indigo-300 flex items-center gap-2">
                      <Wallet className="w-4 h-4" /> Mode: {result.cost}
                    </p>
                  </div>
                  <button 
                    onClick={() => { setStep(1); setResult(null); }}
                    className="text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg font-medium transition-colors border border-white/20"
                  >
                    Mulai Ulang
                  </button>
                </div>

                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {result.days.map((day: any, idx: number) => (
                    <div key={idx} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                      <h4 className="font-bold text-xl mb-4 text-indigo-300">Hari {day.day}</h4>
                      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-indigo-500/30">
                        {day.places.map((place: any, pIdx: number) => (
                          <div key={pIdx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-slate-900 bg-indigo-500 text-slate-900 absolute left-0 md:left-1/2 -ml-4 md:-ml-4 z-10"></div>
                            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] flex pl-8 md:pl-0 md:group-odd:pr-8 md:group-even:pl-8">
                              <div className="w-full bg-slate-800/80 p-4 rounded-xl border border-indigo-500/20 hover:border-indigo-400/50 transition-colors">
                                <span className="text-xs font-bold text-indigo-400 mb-1 block">{place.time} - {place.type}</span>
                                <h5 className="font-bold text-white mb-2">{place.name}</h5>
                                <button className="text-xs bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-md font-medium transition-colors">Google Maps / Pesan</button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex justify-end gap-4">
                  <button className="px-6 py-3 border border-indigo-400/50 rounded-xl text-white font-bold hover:bg-white/10 transition-colors">
                    Save to Account
                  </button>
                  <button className="px-6 py-3 bg-indigo-600 rounded-xl text-white font-bold hover:bg-indigo-500 transition-colors">
                    Export PDF
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
