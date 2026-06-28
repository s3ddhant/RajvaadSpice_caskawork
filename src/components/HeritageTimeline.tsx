import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, CheckCircle2, ChevronRight, Compass, ShieldAlert } from "lucide-react";
import { TIMELINE_EVENTS, IMAGES } from "../data";
import { TimelineEvent } from "../types";

export default function HeritageTimeline() {
  const [activeStep, setActiveStep] = useState<TimelineEvent>(TIMELINE_EVENTS[0]);

  return (
    <section 
      id="timeline" 
      className="py-24 md:py-32 px-6 bg-black relative border-t border-royal-gold/10 overflow-hidden"
    >
      {/* Absolute Luxurious Collection Rug/Carpet Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.collectionBg} 
          alt="Royal Collection Pattern Background" 
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant burgundy and black shadow overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-royal-burgundy/70 to-black/90 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-serif text-xs md:text-sm tracking-[0.3em] text-royal-gold uppercase block mb-3">
            Botanical Chronology & Traceability
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
            The Chronology of <span className="italic text-antique-gold font-light">Purity & Craft</span>
          </h2>
          <p className="text-xs text-warm-ivory/60 tracking-widest mt-4 font-sans leading-relaxed max-w-lg mx-auto uppercase">
            Click on any milestone stage to audit the rigorous historical processes governing our imperial pantry.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mt-6" />
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Timeline Navigation Nodes */}
          <div className="lg:col-span-6 space-y-4 relative">
            
            {/* Continuous vertical connecting line */}
            <div className="absolute left-[29px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-royal-gold via-royal-gold/30 to-transparent pointer-events-none" />

            {TIMELINE_EVENTS.map((event) => {
              const isActive = activeStep.id === event.id;
              return (
                <button
                  key={event.id}
                  onClick={() => setActiveStep(event)}
                  className={`w-full flex items-start text-left p-4 rounded-[16px] transition-all duration-500 relative cursor-pointer group ${
                    isActive 
                      ? "bg-dark-maroon/80 border border-royal-gold/40 shadow-xl shadow-black/20" 
                      : "bg-transparent border border-transparent hover:bg-dark-maroon/20 hover:border-royal-gold/10"
                  }`}
                >
                  {/* Step Node Marker */}
                  <div className="relative z-10 shrink-0 mr-5 mt-1">
                    <div className={`w-[30px] h-[30px] rounded-full border flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? "bg-royal-gold border-royal-gold text-royal-burgundy scale-110 shadow-lg shadow-royal-gold/20" 
                        : "bg-royal-burgundy border-royal-gold/30 text-royal-gold group-hover:border-royal-gold"
                    }`}>
                      <span className="font-serif text-[10px] font-bold">{event.step.split(" / ")[0]}</span>
                    </div>
                  </div>

                  {/* Node Description Text */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] tracking-widest text-antique-gold font-serif uppercase font-semibold">
                        {event.step}
                      </span>
                      {isActive && (
                        <motion.span 
                          layoutId="active-dot" 
                          className="w-1.5 h-1.5 rounded-full bg-royal-gold shrink-0"
                        />
                      )}
                    </div>
                    
                    <h3 className={`font-serif text-base tracking-wide mt-1 transition-colors duration-300 ${
                      isActive ? "text-royal-gold font-medium" : "text-warm-ivory group-hover:text-royal-gold/80"
                    }`}>
                      {event.title}
                    </h3>
                    
                    <p className="text-xs text-warm-ivory/60 mt-1 font-sans line-clamp-1 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <ChevronRight className={`w-4 h-4 text-royal-gold/40 mt-3 ml-2 shrink-0 transition-transform duration-300 ${
                    isActive ? "translate-x-1 text-royal-gold" : "group-hover:translate-x-1"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Side: High Fidelity Details Card (Dynamic) */}
          <div className="lg:col-span-6 lg:sticky lg:top-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass-premium p-8 rounded-[24px] border border-royal-gold/25 relative overflow-hidden shadow-2xl bg-dark-maroon/30"
              >
                {/* Decorative background crest */}
                <div className="absolute top-6 right-6 w-16 h-16 opacity-[0.03] pointer-events-none">
                  <Compass className="w-full h-full text-royal-gold" />
                </div>

                <div className="flex items-center justify-between border-b border-royal-gold/10 pb-5 mb-6">
                  <div>
                    <span className="font-serif text-xs text-royal-gold tracking-widest uppercase">Stage audited details</span>
                    <h4 className="font-serif text-2xl tracking-wide text-warm-ivory font-semibold mt-1">{activeStep.title}</h4>
                  </div>
                  <span className="font-serif text-sm tracking-widest text-antique-gold">{activeStep.step}</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h5 className="font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold mb-2">Process Overview</h5>
                    <p className="text-xs md:text-sm text-warm-ivory/80 leading-relaxed font-sans font-light">
                      {activeStep.description}
                    </p>
                  </div>

                  <div className="p-4 bg-royal-burgundy/40 border border-royal-gold/10 rounded-[12px]">
                    <h5 className="font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-royal-gold" /> Scientific & Traditional Standard
                    </h5>
                    <p className="text-xs text-warm-ivory/70 leading-relaxed font-sans font-light">
                      {activeStep.detail}
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 text-xs text-antique-gold/90 font-serif tracking-wider pt-2">
                    <CheckCircle2 className="w-4 h-4 text-royal-gold" />
                    <span>AUDITED & SEED-VERIFIED SINGLE ORIGIN</span>
                  </div>
                </div>

                {/* Subtle bottom footer banner */}
                <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-royal-gold/30 to-transparent absolute bottom-0 left-0" />
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
