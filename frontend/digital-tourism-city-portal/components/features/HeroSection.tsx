import Link from 'next/link';
import { ArrowRight, Map } from 'lucide-react';

interface HeroProps {
  cityName?: string;
  tagline?: string;
  backgroundImage?: string;
}

export default function HeroSection({
  cityName = "Kota Nuswantara",
  tagline = "Temukan Keindahan, Resapi Budayanya",
  backgroundImage = "https://images.unsplash.com/photo-1555899434-94d1368aa7af?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
}: HeroProps) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <span className="px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white text-sm font-medium mb-6 uppercase tracking-widest inline-block animate-fade-in-up">
          Official Digital Portal
        </span>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Jelajahi <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">{cityName}</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-200 mb-10 max-w-2xl font-light drop-shadow-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {tagline}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <button className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg transition-all hover:bg-slate-100 hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            Explore City
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-orange-600/80 backdrop-blur-md border border-orange-500/50 text-white rounded-full font-bold text-lg transition-all hover:bg-orange-600 hover:scale-105 shadow-[0_0_20px_rgba(234,88,12,0.4)]">
            Plan My Trip
            <Map className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </button>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-white/70">
        <span className="text-xs font-semibold tracking-widest uppercase mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/70 to-transparent"></div>
      </div>
    </section>
  );
}
