import { motion } from "motion/react";
import { Star, Quote, Heart, Award } from "lucide-react";
import { TESTIMONIALS, IMAGES } from "../data";

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="py-24 md:py-32 px-6 bg-black border-y border-royal-gold/10 relative overflow-hidden"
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

      {/* Decorative floral crest top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 opacity-[0.02] pointer-events-none z-10">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-royal-gold w-full h-full">
          <path d="M50 0C50 30 70 50 100 50C70 50 50 70 50 100C50 70 30 50 0 50C30 50 50 30 50 0Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="font-serif text-xs md:text-sm tracking-[0.3em] text-royal-gold uppercase block mb-3">
            Culinary Patron Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
            Voices of <span className="italic text-antique-gold font-light">The Royal Court</span>
          </h2>
          <p className="text-xs text-warm-ivory/60 tracking-widest mt-4 font-sans leading-relaxed max-w-md mx-auto uppercase">
            Statements shared by Michelin-starred masters and generational historians documenting our sensory standards.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mt-6" />
        </div>

        {/* Cards list */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAF6F0] text-[#241A16] p-8 md:p-10 rounded-[24px] border border-[#D4AF37]/20 shadow-2xl relative flex flex-col justify-between hover:scale-[1.02] transition-transform duration-500"
            >
              
              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-3 h-3 border-l border-t border-[#D4AF37]/30" />
              <div className="absolute top-4 right-4 w-3 h-3 border-r border-t border-[#D4AF37]/30" />
              <div className="absolute bottom-4 left-4 w-3 h-3 border-l border-b border-[#D4AF37]/30" />
              <div className="absolute bottom-4 right-4 w-3 h-3 border-r border-b border-[#D4AF37]/30" />

              <div>
                
                {/* Golden quote icon */}
                <div className="mb-6 flex justify-between items-center">
                  <Quote className="w-8 h-8 text-antique-gold/40 fill-antique-gold/10" />
                  <div className="flex text-royal-gold">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-royal-gold text-royal-gold" />
                    ))}
                  </div>
                </div>

                {/* Review Copy */}
                <p className="text-xs md:text-sm leading-relaxed text-[#241A16]/80 font-sans italic font-light mb-8 select-text">
                  "{testimonial.review}"
                </p>

              </div>

              {/* Author Profile */}
              <div className="flex items-center space-x-4 border-t border-[#241A16]/10 pt-6">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 object-cover rounded-full border border-antique-gold"
                  referrerPolicy="no-referrer"
                />
                
                <div className="text-left">
                  <h4 className="font-serif text-sm tracking-wide text-[#3A0E12] font-semibold">{testimonial.name}</h4>
                  <p className="text-[10px] tracking-widest text-[#241A16]/60 font-serif uppercase mt-0.5">{testimonial.role}</p>
                  <span className="text-[9px] text-[#D4AF37] font-serif font-bold uppercase tracking-[0.2em] flex items-center gap-1 mt-1">
                    <Award className="w-3 h-3 text-[#3A0E12]" /> PROVISIONED FOR {testimonial.location}
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
