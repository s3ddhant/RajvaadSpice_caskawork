import { motion } from "motion/react";
import { Sparkles, Compass } from "lucide-react";
import { IMAGES } from "../data";

interface HeroProps {
  onNavigateToSection: (sectionId: string) => void;
}

export default function Hero({ onNavigateToSection }: HeroProps) {
  return (
    <section 
      id="hero"
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-[#24080B] select-none"
    >
      {/* Cinematic Spotlight Backdrop Image - completely unmodified as requested */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="Rajvaad Imperial Background"
          className="w-full h-full object-cover opacity-100"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 text-center max-w-4xl px-6 py-12 flex flex-col items-center justify-center">
        
        {/* Royal Logo Medallion top */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 relative group"
        >
          {/* Ambient back glow */}
          <div className="absolute -inset-4 bg-royal-gold/10 rounded-2xl blur-2xl group-hover:bg-royal-gold/25 transition-all duration-500 pointer-events-none" />
          
          {/* Main square frame representing a royal crest */}
          <div className="w-56 h-56 md:w-72 md:h-72 border-4 border-double border-royal-gold/40 rounded-2xl flex items-center justify-center relative bg-royal-burgundy/80 backdrop-blur-md overflow-hidden shadow-2xl group-hover:border-royal-gold/80 transition-all duration-500">
            <img 
              src={IMAGES.logo} 
              alt="Rajvaad Royal Emblem" 
              className="w-full h-full object-cover scale-[1.01] group-hover:scale-[1.03] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Elegant shimmer reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          </div>
        </motion.div>

        {/* Brand Name Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mb-2"
        >
          <h2 className="font-serif text-6xl md:text-8xl tracking-[0.25em] font-bold gold-text leading-none select-text pb-2">
            RAJVAAD
          </h2>
          <div className="h-[1px] w-48 bg-gradient-to-r from-transparent via-royal-gold/50 to-transparent mx-auto mt-4" />
          <p className="font-serif text-sm md:text-lg tracking-[0.45em] text-antique-gold mt-3 uppercase font-medium">
            Spices of Royal India
          </p>
        </motion.div>

        {/* Editorial Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-2xl"
        >
          <h3 className="font-serif text-xl md:text-2xl text-warm-ivory italic tracking-wide leading-relaxed font-light">
            “From the Royal Kitchens of India”
          </h3>
          <p className="text-xs md:text-sm text-warm-ivory/70 tracking-widest leading-loose mt-4 font-sans max-w-lg mx-auto">
            Handpicked heritage spices sourced from India’s finest micro-climate estates, crafted for absolute purity and extraordinary royal culinary experiences.
          </p>
        </motion.div>

        {/* Luxury CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-6"
        >
          {/* Explore Button */}
          <button
            onClick={() => onNavigateToSection("products")}
            className="group px-8 py-4 bg-royal-gold text-royal-burgundy text-xs tracking-[0.25em] font-serif font-bold uppercase rounded-[8px] border border-royal-gold hover:bg-transparent hover:text-royal-gold transition-all duration-500 flex items-center gap-2 shadow-xl hover:shadow-royal-gold/25 cursor-pointer relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore Collection
              <Sparkles className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          </button>

          {/* Heritage Button */}
          <button
            onClick={() => onNavigateToSection("about")}
            className="group px-8 py-4 bg-transparent text-warm-ivory text-xs tracking-[0.25em] font-serif uppercase rounded-[8px] border border-royal-gold/30 hover:border-royal-gold hover:bg-royal-gold/5 transition-all duration-500 flex items-center gap-2 cursor-pointer"
          >
            Our Heritage
            <Compass className="w-3.5 h-3.5 text-antique-gold group-hover:rotate-45 transition-transform duration-500" />
          </button>
        </motion.div>
      </div>

      {/* Downward slow pulsing scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer opacity-75"
        onClick={() => onNavigateToSection("about")}
      >
        <span className="text-[10px] tracking-[0.3em] font-serif text-antique-gold uppercase mb-2">Heritage</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-royal-gold via-royal-gold/30 to-transparent" />
      </motion.div>
    </section>
  );
}
