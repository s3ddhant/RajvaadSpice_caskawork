import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Soup, Clock, Award, BookOpen, ChefHat, Check, ShoppingBag, RotateCcw } from "lucide-react";
import { Product, SpiceRecipe } from "../types";
import { PRODUCTS, IMAGES } from "../data";

interface GeminiRecipeHubProps {
  onAddMultipleToCart: (products: Product[]) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export default function GeminiRecipeHub({ onAddMultipleToCart, onNavigateToSection }: GeminiRecipeHubProps) {
  const [selectedSpices, setSelectedSpices] = useState<string[]>(["kashmiri-saffron"]);
  const [dietPreference, setDietPreference] = useState<string>("Royal Vegetarian");
  const [dishType, setDishType] = useState<string>("Main Course");
  
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingQuoteIndex, setLoadingQuoteIndex] = useState<number>(0);
  const [recipe, setRecipe] = useState<SpiceRecipe | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successProcured, setSuccessProcured] = useState<boolean>(false);

  const loadingQuotes = [
    "Consulting the archives of the imperial Awadhi court...",
    "Summoning the alchemical science of royal physicians...",
    "Stirring heavy copper handis over hickory wood embers...",
    "Calculating the volatile oil equilibrium of stone-ground green cardamom...",
    "Slow-drying mogra grade saffron threads under Pampore autumn skies...",
    "Unlocking the secret spices box of the Jaipur palace kitchen..."
  ];

  // Rotate loading quotes slowly
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingQuoteIndex((prev) => (prev + 1) % loadingQuotes.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSpiceToggle = (id: string) => {
    if (selectedSpices.includes(id)) {
      if (selectedSpices.length > 1) {
        setSelectedSpices(selectedSpices.filter((s) => s !== id));
      }
    } else {
      setSelectedSpices([...selectedSpices, id]);
    }
  };

  const formulateRecipe = async () => {
    setIsLoading(true);
    setError(null);
    setRecipe(null);
    setSuccessProcured(false);

    try {
      // Map IDs to product names
      const spiceNames = selectedSpices.map((id) => {
        const prod = PRODUCTS.find((p) => p.id === id);
        return prod ? prod.name : id;
      });

      const response = await fetch("/api/gemini/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spices: spiceNames,
          dietPreference,
          dishType
        })
      });

      if (!response.ok) {
        throw new Error("Our royal scribes could not decode the recipe scrolls. Please verify your connection.");
      }

      const data = await response.json();
      setRecipe(data);
    } catch (err: any) {
      setError(err.message || "Failed to formulate recipe.");
    } finally {
      setIsLoading(false);
    }
  };

  // Ecommerce integration: Add all selected spices in the recipe to the cart!
  const handleProcureSpices = () => {
    if (!recipe) return;
    
    // Find matching products from PRODUCTS catalog based on selected ids
    const productsToProcure = PRODUCTS.filter((p) => selectedSpices.includes(p.id));
    onAddMultipleToCart(productsToProcure);
    setSuccessProcured(true);

    setTimeout(() => {
      setSuccessProcured(false);
    }, 4000);
  };

  return (
    <section 
      id="sommelier" 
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
            Interactive AI Culinary Consultant
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-warm-ivory leading-tight font-medium">
            The Royal <span className="italic text-antique-gold font-light">Spice Sommelier</span>
          </h2>
          <p className="text-xs text-warm-ivory/60 tracking-widest mt-4 font-sans leading-relaxed max-w-md mx-auto uppercase">
            Formulate bespoke, historically authentic Indian recipes powered by Gemini artificial intelligence.
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-royal-gold to-transparent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Form Controls */}
          <div className="lg:col-span-5 bg-royal-burgundy/60 border border-royal-gold/15 p-6 md:p-8 rounded-[24px] shadow-2xl relative">
            <div className="absolute top-4 right-4 text-royal-gold/15">
              <ChefHat className="w-12 h-12 stroke-[1]" />
            </div>

            <h3 className="font-serif text-lg tracking-widest text-royal-gold uppercase mb-6 border-b border-royal-gold/10 pb-3">
              Configure Formulation
            </h3>

            {/* 1. Spices Selection */}
            <div className="mb-6">
              <label className="block font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold mb-3">
                Select Royal Spices (Multi-Select)
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1 scrollbar-none">
                {PRODUCTS.map((prod) => {
                  const isSelected = selectedSpices.includes(prod.id);
                  return (
                    <button
                      key={prod.id}
                      onClick={() => handleSpiceToggle(prod.id)}
                      className={`p-2.5 rounded-[10px] border text-left text-xs transition-all duration-300 flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? "bg-dark-maroon border-royal-gold/50 text-royal-gold font-medium"
                          : "bg-black/20 border-royal-gold/10 text-warm-ivory/70 hover:border-royal-gold/20"
                      }`}
                    >
                      <span className="truncate">{prod.name.split(" ").slice(0, 3).join(" ")}</span>
                      {isSelected ? (
                        <Check className="w-3.5 h-3.5 text-royal-gold shrink-0 ml-1.5" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-royal-gold/25 shrink-0 ml-1.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Diet Preference */}
            <div className="mb-6">
              <label className="block font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold mb-3">
                Dietary Realm
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "Royal Vegetarian", label: "Shahi Veg" },
                  { id: "Noble Rajputana Meat", label: "Rajputana Non-Veg" },
                  { id: "Imperial Seafood", label: "Seafood" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setDietPreference(item.id)}
                    className={`p-2 text-center rounded-[8px] border text-[10px] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      dietPreference === item.id
                        ? "bg-dark-maroon border-royal-gold/50 text-royal-gold font-bold"
                        : "bg-black/20 border-royal-gold/10 text-warm-ivory/60 hover:border-royal-gold/20"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Course Type */}
            <div className="mb-8">
              <label className="block font-serif text-[11px] tracking-widest text-royal-gold uppercase font-bold mb-3">
                Meal Course Course
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "Main Course Entree", label: "Shahi Entree" },
                  { id: "Imperial Rice and Biryanis", label: "Pulao / Rice" },
                  { id: "Royal Beverage / Dessert", label: "Drinks / Sweets" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setDishType(item.id)}
                    className={`p-2 text-center rounded-[8px] border text-[10px] tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      dishType === item.id
                        ? "bg-dark-maroon border-royal-gold/50 text-royal-gold font-bold"
                        : "bg-black/20 border-royal-gold/10 text-warm-ivory/60 hover:border-royal-gold/20"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={formulateRecipe}
              disabled={isLoading}
              className="w-full py-4 bg-royal-gold hover:bg-white text-royal-burgundy hover:text-royal-burgundy transition-all duration-500 rounded-[8px] font-serif text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-lg hover:shadow-royal-gold/20 cursor-pointer disabled:opacity-50"
              id="formulate-btn"
            >
              <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: "3s" }} />
              FORMULATE SHAHI RECIPE
            </button>
          </div>

          {/* Right Side: Output Frame */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              
              {/* 1. Initial State */}
              {!recipe && !isLoading && !error && (
                <motion.div
                  key="initial"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-dashed border-royal-gold/20 p-12 text-center rounded-[24px] bg-dark-maroon/10 flex flex-col items-center justify-center min-h-[450px]"
                >
                  <Soup className="w-16 h-16 stroke-[0.75] text-royal-gold/30 mb-4" />
                  <h4 className="font-serif text-xl tracking-widest text-warm-ivory">Awaiting Royal Decrees</h4>
                  <p className="text-xs font-sans text-warm-ivory/50 leading-relaxed mt-2 max-w-sm mx-auto">
                    Configure your spice preferences on the left panel, and our AI Sommelier will formulate an authentic, museum-grade recipe carrying historical royal court lore.
                  </p>
                </motion.div>
              )}

              {/* 2. Loading State */}
              {isLoading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-royal-gold/20 p-12 text-center rounded-[24px] bg-dark-maroon/25 flex flex-col items-center justify-center min-h-[450px]"
                >
                  <div className="w-12 h-12 border border-royal-gold/30 rounded-full flex items-center justify-center relative bg-royal-burgundy/60 backdrop-blur-md mb-6">
                    <Sparkles className="w-5 h-5 text-royal-gold animate-spin" />
                    <div className="absolute -inset-1 border border-royal-gold/15 rounded-full animate-ping" />
                  </div>
                  <h4 className="font-serif text-lg tracking-widest text-royal-gold uppercase animate-pulse">Formulating Culinary Architecture</h4>
                  
                  {/* Rotating historical quotes list */}
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingQuoteIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.5 }}
                      className="text-xs font-serif text-warm-ivory/60 mt-4 italic max-w-sm leading-relaxed"
                    >
                      "{loadingQuotes[loadingQuoteIndex]}"
                    </motion.p>
                  </AnimatePresence>
                </motion.div>
              )}

              {/* 3. Error State */}
              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="border border-red-900/40 p-12 text-center rounded-[24px] bg-red-950/20 flex flex-col items-center justify-center min-h-[450px]"
                >
                  <div className="w-12 h-12 rounded-full border border-red-500/30 flex items-center justify-center mb-4 text-red-400">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg tracking-widest text-red-400 uppercase">Scroll Decryption Interrupted</h4>
                  <p className="text-xs font-sans text-warm-ivory/60 leading-relaxed mt-2 max-w-sm">
                    {error}
                  </p>
                  <button
                    onClick={formulateRecipe}
                    className="mt-6 px-5 py-2.5 bg-dark-maroon border border-royal-gold/20 hover:border-royal-gold/40 text-[11px] tracking-widest font-serif text-royal-gold uppercase rounded-[6px]"
                  >
                    Attempt Re-Formulation
                  </button>
                </motion.div>
              )}

              {/* 4. Rich Recipe Document State */}
              {recipe && !isLoading && (
                <motion.div
                  key="recipe"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#FAF6F0] text-[#241A16] p-8 md:p-10 rounded-[24px] shadow-2xl relative overflow-hidden border border-[#D4AF37]/30"
                >
                  
                  {/* Old Parchment Corner Accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-antique-gold/40 rounded-tl-[4px]" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-antique-gold/40 rounded-tr-[4px]" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-antique-gold/40 rounded-bl-[4px]" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-antique-gold/40 rounded-br-[4px]" />

                  {/* Document Header details */}
                  <div className="text-center mb-8 border-b border-[#241A16]/10 pb-6">
                    <span className="font-serif text-[10px] tracking-[0.25em] text-antique-gold uppercase font-bold block mb-1">
                      Imperial Kitchen Formulations
                    </span>
                    <h4 className="font-serif text-3xl md:text-4xl text-[#3A0E12] font-semibold tracking-wide">
                      {recipe.title}
                    </h4>
                    
                    <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs font-serif text-[#241A16]/75">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#3A0E12]/80" /> {recipe.cookingTime}
                      </span>
                      <span className="text-[#241A16]/30">•</span>
                      <span className="flex items-center gap-1 uppercase tracking-wider font-semibold">
                        <Award className="w-3.5 h-3.5 text-[#3A0E12]/80" /> {recipe.difficulty} Complexity
                      </span>
                    </div>
                  </div>

                  {/* Lore Section */}
                  <div className="mb-8 p-4 bg-[#F2EDE2] border-l-2 border-[#D4AF37] rounded-r-[8px]">
                    <h5 className="font-serif text-[11px] tracking-widest text-[#3A0E12] uppercase font-bold mb-1.5 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#3A0E12]" /> Historical Lore & Inspiration
                    </h5>
                    <p className="text-xs leading-relaxed font-sans text-[#241A16]/80 italic">
                      {recipe.history}
                    </p>
                  </div>

                  {/* Ingredients & Steps split */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
                    
                    {/* Ingredients list left */}
                    <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#241A16]/10 pb-6 md:pb-0 md:pr-6">
                      <h5 className="font-serif text-[11px] tracking-widest text-[#3A0E12] uppercase font-bold mb-3">
                        Required Provisions
                      </h5>
                      <ul className="space-y-2 text-xs font-sans text-[#241A16]/80 leading-relaxed font-light">
                        {recipe.ingredients.map((ing, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#D4AF37] font-bold shrink-0">•</span>
                            <span>{ing}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Instructions right */}
                    <div className="md:col-span-7">
                      <h5 className="font-serif text-[11px] tracking-widest text-[#3A0E12] uppercase font-bold mb-3">
                        Imperial Method
                      </h5>
                      <ol className="space-y-4 text-xs font-sans text-[#241A16]/80 leading-relaxed font-light">
                        {recipe.instructions.map((step, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span className="font-serif font-bold text-[#3A0E12] shrink-0 text-sm">{String(idx + 1).padStart(2, "0")}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                  </div>

                  {/* Court Chef Secrets */}
                  <div className="border-t border-[#241A16]/10 pt-6">
                    <h5 className="font-serif text-[11px] tracking-widest text-[#3A0E12] uppercase font-bold mb-3 flex items-center gap-1.5">
                      <ChefHat className="w-4 h-4 text-[#3A0E12]" /> Court Chef Pro-Secrets
                    </h5>
                    <ul className="space-y-2 text-xs font-sans text-[#241A16]/85 leading-relaxed font-light italic">
                      {recipe.chefSecrets.map((secret, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#3A0E12] shrink-0 mt-0.5">⚜</span>
                          <span>{secret}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Ecommerce action bar bottom */}
                  <div className="mt-10 border-t border-[#241A16]/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-left w-full sm:w-auto">
                      <h6 className="font-serif text-xs text-[#3A0E12] font-semibold">Ingredients Procuring Available</h6>
                      <p className="text-[10px] text-[#241A16]/60 font-sans">Add all Rajvaad spices used directly to cart.</p>
                    </div>

                    <div className="flex gap-3 w-full sm:w-auto">
                      <button
                        onClick={handleProcureSpices}
                        className={`px-5 py-3 rounded-[8px] text-xs font-serif tracking-widest uppercase font-bold transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer ${
                          successProcured 
                            ? "bg-green-700 text-white" 
                            : "bg-[#3A0E12] hover:bg-black text-[#FAF6F0]"
                        }`}
                        id="procure-spices-btn"
                      >
                        {successProcured ? (
                          <>Spices Added! <Check className="w-4 h-4" /></>
                        ) : (
                          <>Procure Imperial Spices <ShoppingBag className="w-4 h-4" /></>
                        )}
                      </button>

                      <button
                        onClick={() => { setRecipe(null); }}
                        className="p-3 bg-[#FAF6F0] hover:bg-[#F2EDE2] border border-[#241A16]/20 rounded-[8px] text-xs font-serif uppercase tracking-widest text-[#241A16] cursor-pointer"
                        title="Formulate New Formulation"
                        id="reset-sommelier"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
