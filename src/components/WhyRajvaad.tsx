import { motion } from "motion/react";
import { ShieldCheck, MapPin, Cpu, Sparkles, Leaf, Sprout, Hammer, Award } from "lucide-react";
import { WHY_RAJVAAD, IMAGES } from "../data";

// Helper to render premium gold icon
const renderGoldIcon = (iconName: string) => {
  const props = { className: "w-8 h-8 text-royal-gold stroke-[1.25]" };
  switch (iconName) {
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "MapPin":
      return <MapPin {...props} />;
    case "Cpu":
      return <Cpu {...props} />;
    case "Sparkles":
      return <Sparkles {...props} />;
    default:
      return <Award {...props} />;
  }
};

export default function WhyRajvaad() {
  return (
    <section 
      id="why-rajvaad" 
      className="py-24 md:py-32 px-6 bg-black border-t border-royal-gold/10 relative overflow-hidden"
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
            Heirloom Quality Purity Standards
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
            The Virtues of <span className="italic text-antique-gold font-light">Rajvaad Craft</span>
          </h2>
          <p className="text-xs text-warm-ivory/60 tracking-widest mt-4 font-sans leading-relaxed max-w-lg mx-auto uppercase">
            Sustaining single-origin heritage with natural processes that put quality above production speed.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mt-6" />
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_RAJVAAD.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="glass-premium hover:bg-dark-maroon/60 p-8 rounded-[20px] transition-all duration-500 hover:scale-[1.03] hover:border-royal-gold/40 shadow-xl relative group flex flex-col justify-between"
            >
              <div>
                {/* Gold Foil Accent Corners inside card */}
                <div className="absolute top-4 left-4 w-3 h-3 border-l border-t border-royal-gold/20 group-hover:border-royal-gold/60 transition-colors" />
                <div className="absolute top-4 right-4 w-3 h-3 border-r border-t border-royal-gold/20 group-hover:border-royal-gold/60 transition-colors" />
                <div className="absolute bottom-4 left-4 w-3 h-3 border-l border-b border-royal-gold/20 group-hover:border-royal-gold/60 transition-colors" />
                <div className="absolute bottom-4 right-4 w-3 h-3 border-r border-b border-royal-gold/20 group-hover:border-royal-gold/60 transition-colors" />

                {/* Floating Ring around icon */}
                <div className="mb-6 w-16 h-16 border border-royal-gold/15 group-hover:border-royal-gold/40 rounded-full flex items-center justify-center relative bg-royal-burgundy/40 shadow-inner group-hover:shadow-royal-gold/10 transition-all duration-500">
                  {renderGoldIcon(item.icon)}
                  <div className="absolute -inset-1 border border-royal-gold/0 group-hover:border-royal-gold/10 rounded-full animate-pulse transition-all" />
                </div>

                <h3 className="font-serif text-lg tracking-wide text-warm-ivory group-hover:text-royal-gold transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-xs text-warm-ivory/75 leading-relaxed font-sans font-light mt-3">
                  {item.description}
                </p>
              </div>

              {/* Shimmer line bottom */}
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-royal-gold/0 group-hover:via-royal-gold/30 to-transparent mt-6 transition-all duration-700" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
