import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, Compass, Eye } from "lucide-react";
import { GALLERY_ITEMS, IMAGES } from "../data";

export default function Gallery() {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const filters = ["All", "Ambience", "Saffron", "Whole Spices", "Craftsmanship", "Chillies", "Turmeric"];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return selectedFilter === "All" || item.category === selectedFilter || selectedFilter.includes(item.category);
  });

  return (
    <section 
      id="gallery" 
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
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-xs md:text-sm tracking-[0.3em] text-royal-gold uppercase block mb-3">
            Botanical Vignettes & Atmosphere
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
            The Museum <span className="italic text-antique-gold font-light">Gallery Grid</span>
          </h2>
          <p className="text-xs text-warm-ivory/60 tracking-widest mt-4 font-sans leading-relaxed max-w-md mx-auto uppercase">
            A visual retrospective documenting the copper culinary vessels, golden crop fields, and slow stone crushing.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mt-6" />
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-1.5 text-[10px] md:text-xs font-serif tracking-widest uppercase transition-all duration-300 rounded-full border cursor-pointer ${
                selectedFilter === filter
                  ? "bg-royal-gold/15 border-royal-gold text-royal-gold font-semibold"
                  : "border-royal-gold/10 text-warm-ivory/50 hover:text-royal-gold hover:border-royal-gold/30"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative rounded-[20px] overflow-hidden border border-royal-gold/10 hover:border-royal-gold/30 bg-dark-maroon/20 aspect-[4/3] shadow-lg cursor-default"
              >
                {/* Photo frame */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-[20px] transform group-hover:scale-105 transition-transform duration-1000 grayscale-[10%] group-hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />

                {/* Dark fog overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Golden Corner Trim accents on hover */}
                <div className="absolute top-4 left-4 w-4 h-4 border-l border-t border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tl-[4px]" />
                <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-tr-[4px]" />
                <div className="absolute bottom-4 left-4 w-4 h-4 border-l border-b border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-bl-[4px]" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-r border-b border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-br-[4px]" />

                {/* Visual Label Text */}
                <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-end h-full text-left pointer-events-none">
                  <span className="font-serif text-[10px] tracking-widest text-royal-gold uppercase mb-1 flex items-center gap-1">
                    <Compass className="w-3 h-3 text-royal-gold" /> {item.category}
                  </span>
                  
                  <h4 className="font-serif text-lg tracking-wide text-warm-ivory transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    {item.title}
                  </h4>
                  
                  <p className="text-[10px] text-warm-ivory/50 font-sans tracking-wider opacity-0 group-hover:opacity-100 mt-2 transition-opacity duration-500 delay-100 uppercase">
                    Audit Verification Complete
                  </p>
                </div>

                {/* Eye icon float top right */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-8 h-8 rounded-full bg-royal-burgundy/80 backdrop-blur-sm border border-royal-gold/20 flex items-center justify-center">
                    <Eye className="w-4 h-4 text-royal-gold" />
                  </div>
                </div>

              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
