import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, Heart, ShoppingBag, Eye, X, Compass, Award, Star, ArrowRight } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS, IMAGES } from "../data";

interface ProductsProps {
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: Product[];
}

export default function Products({ onAddToCart, onAddToWishlist, wishlist }: ProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  
  // States for interactive zoom
  const [zoomStyle, setZoomStyle] = useState({ display: "none", backgroundPosition: "0% 0%" });
  const zoomContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: "all", label: "Imperial Vault (All)" },
    { id: "saffron", label: "Royal Saffron" },
    { id: "powder", label: "Pure Ground" },
    { id: "whole", label: "Select Whole" },
    { id: "blend", label: "Shahi Blends" }
  ];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.hindiName.includes(searchQuery) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const isProductWishlisted = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Magnifier zoom handler
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const container = zoomContainerRef.current;
    if (!container) return;

    const { left, top, width, height } = container.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;

    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none", backgroundPosition: "0% 0%" });
  };

  return (
    <section id="products" className="py-24 px-6 bg-black relative overflow-hidden">
      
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

      {/* Decorative floral corner accents */}
      <div className="absolute top-10 right-10 w-24 h-24 opacity-5 pointer-events-none select-none z-10">
        <svg viewBox="0 0 100 100" fill="currentColor" className="text-royal-gold">
          <path d="M50 0C50 30 70 50 100 50C70 50 50 70 50 100C50 70 30 50 0 50C30 50 50 30 50 0Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif text-xs md:text-sm tracking-[0.3em] text-royal-gold uppercase block mb-3">
            Royal Catalog of Provisions
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
            Explore <span className="italic text-antique-gold font-light">The Shahi Collection</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mt-6" />
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-royal-gold/10 pb-8">
          
          {/* Categories Tab selector */}
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-3 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-serif tracking-widest uppercase rounded-[6px] border transition-all duration-300 shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-royal-gold text-royal-burgundy border-royal-gold font-semibold shadow-md"
                    : "border-royal-gold/15 text-warm-ivory/60 hover:text-royal-gold hover:border-royal-gold/40"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search Imperial Pantry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-dark-maroon/40 border border-royal-gold/20 text-warm-ivory placeholder-warm-ivory/30 pl-10 pr-4 py-2.5 rounded-[8px] text-xs font-sans tracking-widest focus:outline-none focus:border-royal-gold transition-all"
            />
            <Search className="w-4 h-4 text-royal-gold/60 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="group relative bg-dark-maroon/25 border border-royal-gold/10 hover:border-royal-gold/40 p-5 rounded-[20px] transition-all duration-500 hover:shadow-2xl hover:shadow-royal-gold/5 flex flex-col justify-between"
              >
                
                {/* Popularity ribbon */}
                {product.isPopular && (
                  <span className="absolute top-4 left-4 bg-royal-gold text-royal-burgundy font-serif font-bold text-[9px] tracking-widest py-1 px-3.5 rounded-[4px] uppercase z-10 shadow-sm">
                    POPULAR HARVEST
                  </span>
                )}

                {/* Wishlist quick action */}
                <button
                  onClick={() => onAddToWishlist(product)}
                  className="absolute top-4 right-4 z-10 p-2.5 bg-royal-burgundy/60 backdrop-blur-sm border border-royal-gold/10 hover:border-royal-gold/40 rounded-full text-warm-ivory transition-colors group/heart"
                  id={`wishlist-quick-${product.id}`}
                >
                  <Heart 
                    className={`w-4 h-4 transition-transform duration-300 group-hover/heart:scale-110 ${
                      isProductWishlisted(product.id) ? "fill-royal-gold text-royal-gold" : "text-warm-ivory/60"
                    }`} 
                  />
                </button>

                {/* Product Image Frame */}
                <div>
                  <div className="relative aspect-square w-full rounded-[14px] overflow-hidden bg-royal-burgundy border border-royal-gold/5 mb-6 group-hover:border-royal-gold/20 transition-colors">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-[14px] transform group-hover:scale-105 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow inside */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* View details eye button */}
                    <button
                      onClick={() => setActiveProductModal(product)}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      id={`view-overlay-${product.id}`}
                    >
                      <span className="flex items-center gap-2 px-5 py-2.5 bg-royal-burgundy border border-royal-gold rounded-[8px] font-serif text-xs tracking-widest text-royal-gold uppercase font-medium hover:bg-royal-gold hover:text-royal-burgundy transition-colors shadow-lg">
                        <Eye className="w-4 h-4" /> View Details
                      </span>
                    </button>
                  </div>

                  {/* Hindi & English Names */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-widest text-antique-gold font-serif uppercase">{product.categoryLabel}</span>
                      <span className="font-serif text-xs text-royal-gold font-bold">{product.hindiName}</span>
                    </div>
                    <h3 className="font-serif text-lg tracking-wide text-warm-ivory mt-1 group-hover:text-royal-gold transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-warm-ivory/60 mt-2 font-sans line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Pricing & Cart Action */}
                <div className="border-t border-royal-gold/10 pt-4 mt-2 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-warm-ivory/40 font-sans uppercase">Provisions Price</p>
                    <p className="font-serif text-lg text-royal-gold font-bold mt-0.5">₹{product.price} <span className="text-xs font-normal text-warm-ivory/60">/ {product.weight}</span></p>
                  </div>

                  <button
                    onClick={() => onAddToCart(product)}
                    className="p-3 bg-dark-maroon hover:bg-royal-gold border border-royal-gold text-royal-gold hover:text-royal-burgundy rounded-[8px] transition-all duration-300 cursor-pointer shadow-md"
                    id={`add-quick-${product.id}`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty Search State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-warm-ivory/40 max-w-md mx-auto border border-royal-gold/15 rounded-[20px] bg-dark-maroon/20 p-8 mt-12">
            <Search className="w-12 h-12 mx-auto stroke-[1] text-royal-gold/30 mb-4 animate-pulse" />
            <h3 className="font-serif text-lg tracking-widest text-warm-ivory">VAULT SEARCH DRY</h3>
            <p className="text-xs font-sans text-warm-ivory/50 leading-relaxed mt-2">
              No shahi spices matching "{searchQuery}" could be located within our secure catalog vaults. Please double check the query or try a different spelling.
            </p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
              className="mt-6 text-xs tracking-widest font-serif text-royal-gold uppercase underline hover:text-white"
            >
              Reset Pantry Filters
            </button>
          </div>
        )}

      </div>

      {/* Product Details Modal with interactive Zoom */}
      <AnimatePresence>
        {activeProductModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setActiveProductModal(null); handleMouseLeave(); }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="fixed inset-x-4 inset-y-12 md:inset-y-16 md:inset-x-12 lg:max-w-5xl lg:mx-auto bg-royal-burgundy border border-royal-gold/25 rounded-[24px] shadow-2xl z-50 overflow-hidden flex flex-col md:flex-row"
            >
              
              {/* Left Side: Product Image & Interactive Magnifier */}
              <div className="md:w-1/2 relative bg-black/40 flex flex-col items-center justify-center p-6 border-b md:border-b-0 md:border-r border-royal-gold/10">
                
                {/* Visual Guidelines Tip */}
                <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-sm border border-royal-gold/20 py-1 px-3 rounded-full text-[9px] tracking-widest text-antique-gold uppercase font-serif">
                  Hover photo to magnify botany
                </div>

                {/* Target zoom frame */}
                <div 
                  ref={zoomContainerRef}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="relative aspect-square w-full max-w-sm rounded-[16px] overflow-hidden border border-royal-gold/15 shadow-xl bg-royal-burgundy cursor-crosshair group"
                >
                  <img
                    src={activeProductModal.image}
                    alt={activeProductModal.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Lens magnification hover output */}
                  <div
                    style={{
                      ...zoomStyle,
                      backgroundImage: `url(${activeProductModal.image})`,
                      backgroundSize: "220%",
                      backgroundRepeat: "no-repeat"
                    }}
                    className="absolute inset-0 pointer-events-none border border-royal-gold shadow-inner"
                  />
                </div>

                <div className="mt-4 flex gap-4 text-center text-[11px] font-serif text-antique-gold/80 tracking-widest">
                  <span>ORIGIN: {activeProductModal.origin}</span>
                </div>
              </div>

              {/* Right Side: Detailed Narrative */}
              <div className="md:w-1/2 p-8 overflow-y-auto flex flex-col justify-between max-h-full">
                <div>
                  
                  {/* Modal Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-xs text-royal-gold tracking-widest uppercase">{activeProductModal.categoryLabel}</span>
                    <button 
                      onClick={() => { setActiveProductModal(null); handleMouseLeave(); }} 
                      className="text-warm-ivory/60 hover:text-royal-gold transition-colors p-1"
                      id="close-product-modal"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Titles */}
                  <div className="flex items-baseline justify-between gap-4 border-b border-royal-gold/10 pb-4 mb-4">
                    <div>
                      <h3 className="font-serif text-2xl tracking-wide text-warm-ivory font-semibold">{activeProductModal.name}</h3>
                      <p className="text-xs text-antique-gold font-serif mt-1 italic tracking-wider">{activeProductModal.hindiName} • Direct Sourced Harvest</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-serif text-xl text-royal-gold font-bold block">₹{activeProductModal.price}</span>
                      <span className="text-[10px] text-warm-ivory/50 font-sans block">/ {activeProductModal.weight}</span>
                    </div>
                  </div>

                  {/* Ratings */}
                  <div className="flex items-center space-x-1.5 mb-5 text-royal-gold">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-royal-gold text-royal-gold" />
                      ))}
                    </div>
                    <span className="text-xs font-serif text-warm-ivory/80 ml-1">({activeProductModal.rating} Rating • {activeProductModal.reviewsCount} Court Inspections)</span>
                  </div>

                  {/* Long Narrative Description */}
                  <div className="space-y-4 mb-6">
                    <p className="text-xs md:text-sm text-warm-ivory/80 leading-relaxed font-sans font-light">
                      {activeProductModal.longDescription}
                    </p>

                    {/* Aroma profile highlight box */}
                    <div className="p-3.5 bg-dark-maroon/40 border border-royal-gold/10 rounded-[10px]">
                      <h5 className="font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5" /> Aroma Profiling & Sensory Notes
                      </h5>
                      <p className="text-xs text-warm-ivory/70 italic leading-relaxed mt-1">{activeProductModal.aromaProfile}</p>
                    </div>
                  </div>

                  {/* Active Health Benefits list */}
                  <div className="mb-8">
                    <h5 className="font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold mb-3 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" /> Medicinal Virtues & Holistic Benefits
                    </h5>
                    <ul className="space-y-2 text-xs text-warm-ivory/70 font-sans font-light">
                      {activeProductModal.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-royal-gold mt-1 shrink-0">•</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Purchase Button Action bar */}
                <div className="border-t border-royal-gold/15 pt-6 mt-6 flex flex-col sm:flex-row gap-4 items-center">
                  <button
                    onClick={() => {
                      onAddToCart(activeProductModal);
                      setActiveProductModal(null);
                      handleMouseLeave();
                    }}
                    className="w-full sm:flex-1 bg-royal-gold hover:bg-white text-royal-burgundy hover:text-royal-burgundy py-3 text-xs tracking-[0.2em] uppercase font-serif font-bold transition-all duration-300 rounded-[8px] flex items-center justify-center gap-2"
                    id={`modal-add-${activeProductModal.id}`}
                  >
                    Add to Royal Cart <ShoppingBag className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      onAddToWishlist(activeProductModal);
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-transparent hover:bg-royal-gold/10 border border-royal-gold/30 text-warm-ivory hover:text-royal-gold text-xs tracking-[0.2em] uppercase font-serif transition-all rounded-[8px]"
                    id={`modal-wishlist-${activeProductModal.id}`}
                  >
                    {isProductWishlisted(activeProductModal.id) ? "Wishlisted" : "Pin to Wishlist"}
                  </button>
                </div>

              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </section>
  );
}
