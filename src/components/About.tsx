import { motion } from "motion/react";
import { IMAGES } from "../data";
import { BookOpen, Award, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <section 
      id="about" 
      className="py-24 md:py-32 px-6 border-y border-royal-gold/10 relative overflow-hidden bg-black"
    >
      {/* Absolute Luxurious Carpet Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.heritageBg} 
          alt="Royal Heritage Pattern Background" 
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        {/* Soft dark burgundy gradient overlay to guarantee superb text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-royal-burgundy/60 to-black/85 pointer-events-none" />
      </div>

      {/* Absolute Decorative Motifs */}
      <div className="absolute top-0 left-0 w-64 h-64 border-l border-t border-royal-gold/5 pointer-events-none rounded-tl-[100px] mt-10 ml-10 z-10" />
      <div className="absolute bottom-0 right-0 w-64 h-64 border-r border-b border-royal-gold/5 pointer-events-none rounded-br-[100px] mb-10 mr-10 z-10" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Museum Painting Frame Illustration */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Double Border Framing */}
            <div className="absolute -inset-4 border border-royal-gold/20 rounded-[24px] pointer-events-none z-0" />
            <div className="relative p-2 bg-royal-burgundy border border-royal-gold/30 rounded-[20px] shadow-2xl overflow-hidden group">
              
              {/* Premium Heritage Image */}
              <img
                src={IMAGES.palaceKitchen}
                alt="Imperial Indian Palace Cuisine Heritage"
                className="w-full aspect-[4/5] object-cover rounded-[14px] grayscale-[15%] group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Gold foil decorative tag */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-premium-strong rounded-[10px] border border-royal-gold/25">
                <p className="font-serif text-[10px] tracking-[0.25em] text-royal-gold uppercase text-center">
                  Plate I: The Royal Imperial Kitchen archives, circa 1720
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Editorial Text Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-serif text-xs md:text-sm tracking-[0.3em] text-royal-gold uppercase block mb-3">
                Archival Records of Flavours
              </span>
              
              <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
                Sustaining India’s Absolute <br />
                <span className="italic text-antique-gold font-light">Spiced Heritage</span>
              </h2>
              
              <div className="h-[1px] w-24 bg-royal-gold/30 my-6" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 text-sm text-warm-ivory/80 leading-relaxed font-sans font-light"
            >
              <p>
                In the majestic royal courts of India, cooking was never deemed an ordinary chore; it was revered as a highly sophisticated art form—an alchemical science of balancing life-force energy, flavor intensity, and deep aroma. Spices were stored under lock and key alongside precious jewels, handpicked exclusively by state royal physicians and head chefs (the <span className="italic text-royal-gold">Khansamas</span>) to preserve physical vitality.
              </p>
              <p>
                <strong className="text-warm-ivory font-medium">Rajvaad</strong> represents the restoration of this grand culinary era. We believe modern industrial processing has stripped traditional spices of their organic core. High-speed steel mills burn off the delicate essential oils, leaving behind tasteless, nutrient-dead powders loaded with artificial fillers and chemical glazes.
              </p>
              <p>
                We source our crops directly from families holding ancestral heritage farms. Sun-dried with natural ventilation, our spices are then hand-graded and ground slowly on dense stone wheels that run at ambient temperatures. This preserves the dense concentrations of Curcumin in our turmeric, active Piperine in our black pepper, and Crocin in our magnificent Mogra saffron, guaranteeing a pure culinary experience.
              </p>
            </motion.div>

            {/* Micro Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 border-t border-royal-gold/10 pt-8"
            >
              <div className="flex items-start space-x-3">
                <BookOpen className="w-5 h-5 text-royal-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm tracking-wider text-warm-ivory font-medium">Ancient Scrolls</h4>
                  <p className="text-[11px] text-warm-ivory/60 mt-1">Formulas derived from court kitchen journals.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-royal-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm tracking-wider text-warm-ivory font-medium">Uncompromised</h4>
                  <p className="text-[11px] text-warm-ivory/60 mt-1">100% stem-removed and raw-stone ground.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-royal-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-sm tracking-wider text-warm-ivory font-medium">Royal Purity</h4>
                  <p className="text-[11px] text-warm-ivory/60 mt-1">Direct single-origin lineage guarantees.</p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
