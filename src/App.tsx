import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, ArrowRight, Instagram, Facebook, Twitter, ShieldCheck, Mail, Check } from "lucide-react";
import { CartItem, Product } from "./types";
import { PRODUCTS, IMAGES } from "./data";

// Subcomponents
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import WhyRajvaad from "./components/WhyRajvaad";
import Products from "./components/Products";
import HeritageTimeline from "./components/HeritageTimeline";
import GeminiRecipeHub from "./components/GeminiRecipeHub";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CheckoutModal from "./components/CheckoutModal";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState<boolean>(false);

  // Cart Handlers
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist Handlers
  const handleAddToWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      const existing = prevWishlist.find((item) => item.id === product.id);
      if (existing) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== productId));
  };

  const handleMoveToCart = (product: Product) => {
    handleAddToCart(product);
    handleRemoveFromWishlist(product.id);
  };

  // Add multiple (from AI Recipe Hub's "Procure Spices" button)
  const handleAddMultipleToCart = (productsToProcure: Product[]) => {
    setCart((prevCart) => {
      let tempCart = [...prevCart];
      productsToProcure.forEach((product) => {
        const idx = tempCart.findIndex((item) => item.product.id === product.id);
        if (idx > -1) {
          tempCart[idx] = { ...tempCart[idx], quantity: tempCart[idx].quantity + 1 };
        } else {
          tempCart.push({ product, quantity: 1 });
        }
      });
      return tempCart;
    });
  };

  // Smooth Scroll Navigation Handler
  const handleNavigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Newsletter Submit handler
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitted(true);
    setNewsletterEmail("");
    setTimeout(() => {
      setNewsletterSubmitted(false);
    }, 4000);
  };

  return (
    <div className="bg-royal-burgundy min-h-screen text-warm-ivory select-none font-sans relative overflow-hidden">
      
      {/* Immersive UI Vignette & Circular Golden Ornaments */}
      <div className="vignette fixed inset-0 pointer-events-none z-20" />
      <div className="ornament absolute -top-20 -left-20 w-96 h-96 border-[40px] border-double border-royal-gold rounded-full z-0 pointer-events-none" />
      <div className="ornament absolute -bottom-20 -right-20 w-80 h-80 border-[30px] border-double border-royal-gold rounded-full z-0 pointer-events-none" />

      {/* Decorative Gold Filigree Side Accents (Absolute desktop) */}
      <div className="hidden xl:block fixed left-4 top-1/2 -translate-y-1/2 z-30 opacity-15 select-none pointer-events-none text-royal-gold">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent to-royal-gold" />
          <span className="font-serif text-[10px] tracking-[0.4em] uppercase vertical-rl text-right transform rotate-180">
            RAJVAAD IMPERIAL VAULT
          </span>
          <div className="w-[1px] h-32 bg-gradient-to-t from-transparent to-royal-gold" />
        </div>
      </div>

      <div className="hidden xl:block fixed right-4 top-1/2 -translate-y-1/2 z-30 opacity-15 select-none pointer-events-none text-royal-gold">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-[1px] h-32 bg-gradient-to-b from-transparent to-royal-gold" />
          <span className="font-serif text-[10px] tracking-[0.4em] uppercase vertical-rl text-right">
            SPICES OF ROYAL INDIA
          </span>
          <div className="w-[1px] h-32 bg-gradient-to-t from-transparent to-royal-gold" />
        </div>
      </div>

      {/* Nav bar */}
      <Navbar
        cart={cart}
        wishlist={wishlist}
        onRemoveFromCart={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onMoveToCart={handleMoveToCart}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Main Sections */}
      <Hero onNavigateToSection={handleNavigateToSection} />
      
      <Products
        onAddToCart={handleAddToCart}
        onAddToWishlist={handleAddToWishlist}
        wishlist={wishlist}
      />
      
      <About />
      
      <WhyRajvaad />
      
      <HeritageTimeline />
      
      <GeminiRecipeHub
        onAddMultipleToCart={handleAddMultipleToCart}
        onNavigateToSection={handleNavigateToSection}
      />
      
      <Gallery />
      
      <Testimonials />

      {/* LARGE EDITORIAL CALL-TO-ACTION (CTA) SECTION */}
      <section className="py-24 md:py-32 bg-black px-6 relative overflow-hidden border-t border-royal-gold/10 text-center">
        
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

        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 border border-royal-gold/20 rounded-full flex items-center justify-center mb-6 relative bg-royal-burgundy/40">
            <Sparkles className="w-5 h-5 text-royal-gold" />
          </div>

          <span className="font-serif text-xs md:text-sm tracking-[0.35em] text-royal-gold uppercase block mb-3 font-semibold">
            The Coronation of Flavours
          </span>

          <h2 className="font-serif text-4xl md:text-6xl tracking-wide text-warm-ivory leading-tight font-medium max-w-2xl">
            Experience <br />
            <span className="italic text-antique-gold font-light">The Sublime Royal Gastronomy</span>
          </h2>

          <p className="text-xs md:text-sm text-warm-ivory/70 tracking-widest leading-loose mt-6 max-w-lg font-sans">
            Acquire your date-stamped heavyweight ultraviolet-filtering glass jars today, sourced directly from families holding direct agricultural heritage plots.
          </p>

          <button
            onClick={() => handleNavigateToSection("products")}
            className="mt-12 group px-10 py-4 bg-royal-gold text-royal-burgundy text-xs tracking-[0.25em] font-serif font-bold uppercase rounded-[8px] border border-royal-gold hover:bg-transparent hover:text-royal-gold transition-all duration-500 flex items-center gap-2 shadow-xl hover:shadow-royal-gold/25 cursor-pointer"
          >
            Shop The Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-[#1C0608] border-t border-royal-gold/15 py-16 px-6 relative text-warm-ivory/80">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-royal-gold/10">
            
            {/* Left Col: Brand credentials */}
            <div className="md:col-span-5 space-y-4">
              <h3 className="font-serif text-2xl tracking-[0.2em] text-royal-gold font-bold">RAJVAAD</h3>
              <p className="font-serif text-[10px] tracking-[0.3em] text-antique-gold uppercase">Spices of Royal India</p>
              
              <p className="text-xs text-warm-ivory/60 font-sans leading-relaxed max-w-sm font-light pt-2">
                Restoring the sacred heritage of pure, slow stone-ground Indian spices. We source directly from premium micro-climate fields, bypassing high-speed mills to retain volatile essential oils.
              </p>

              {/* Contact Credentials */}
              <div className="space-y-1.5 pt-3 text-xs font-sans font-light text-warm-ivory/70">
                <p className="flex items-center gap-2">
                  <span className="text-royal-gold font-serif font-medium uppercase tracking-wider text-[10px]">Email:</span>
                  <a href="mailto:caskaworks@gmail.com" className="hover:text-royal-gold transition-colors">caskaworks@gmail.com</a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-royal-gold font-serif font-medium uppercase tracking-wider text-[10px]">Phone:</span>
                  <a href="tel:9226944486" className="hover:text-royal-gold transition-colors">9226944486</a>
                </p>
              </div>

              <div className="flex items-center space-x-4 pt-4">
                <a href="#instagram" className="w-9 h-9 border border-royal-gold/15 rounded-full flex items-center justify-center hover:border-royal-gold hover:text-royal-gold transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#facebook" className="w-9 h-9 border border-royal-gold/15 rounded-full flex items-center justify-center hover:border-royal-gold hover:text-royal-gold transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#twitter" className="w-9 h-9 border border-royal-gold/15 rounded-full flex items-center justify-center hover:border-royal-gold hover:text-royal-gold transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Middle Col: Navigation Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="font-serif text-xs tracking-[0.25em] text-royal-gold uppercase font-bold">The Archives</h4>
              <ul className="space-y-2.5 text-xs font-sans font-light">
                {[
                  { id: "products", label: "Ground Catalog" },
                  { id: "about", label: "Heritage Scrolls" },
                  { id: "timeline", label: "Traceability Records" },
                  { id: "sommelier", label: "Spice Sommelier" },
                  { id: "gallery", label: "Vignettes Vault" }
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavigateToSection(item.id)}
                      className="hover:text-royal-gold transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Col: Newsletter Subscription */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="font-serif text-xs tracking-[0.25em] text-royal-gold uppercase font-bold">Imperial Bulletins</h4>
              <p className="text-xs text-warm-ivory/60 font-sans leading-relaxed font-light">
                Subscribe to receive premium micro-harvest alerts, culinary historiography, and seasonal court formulas.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="pt-2 flex flex-col sm:flex-row gap-2 max-w-sm">
                <div className="relative flex-1">
                  <input
                    required
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter E-Scribe..."
                    className="w-full bg-dark-maroon/25 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3 py-2.5 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all"
                  />
                  <Mail className="w-3.5 h-3.5 text-royal-gold/50 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>

                <button
                  type="submit"
                  className="bg-royal-gold hover:bg-white text-royal-burgundy px-5 py-2.5 text-[10px] tracking-widest font-serif font-bold uppercase rounded-[8px] transition-colors flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                  id="newsletter-btn"
                >
                  {newsletterSubmitted ? (
                    <><Check className="w-3 h-3" /> Subscribed</>
                  ) : (
                    "Register"
                  )}
                </button>
              </form>
            </div>

          </div>

          {/* Sub Footer Legal / Traceability Disclaimers */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] text-warm-ivory/40 font-sans tracking-wider space-y-4 md:space-y-0">
            <p className="text-center md:text-left font-light">
              © 2026 RAJVAAD SPICES PRIVATE LIMITED. ALL ROYAL COVENANTS CONSERVED.
            </p>
            <div className="flex items-center space-x-1.5 font-serif text-royal-gold/70">
              <ShieldCheck className="w-4 h-4 text-royal-gold/70" />
              <span>LAB-CERTIFIED CURCUMIN & CROCIN DENSITIES</span>
            </div>
            <div className="flex space-x-6 font-light">
              <a href="#terms" className="hover:text-royal-gold transition-colors">TERMS OF DISPATCH</a>
              <a href="#privacy" className="hover:text-royal-gold transition-colors">PRIVACY CODES</a>
            </div>
          </div>

          {/* Caska Works Demo Disclaimer Note */}
          <div className="pt-6 mt-6 border-t border-royal-gold/5 text-center text-[9px] text-warm-ivory/25 tracking-widest font-sans font-light uppercase">
            Note: This website is a demo website developed by Caska Works.
          </div>

        </div>
      </footer>

      {/* Checkout Modal Frame */}
      <CheckoutModal
        cart={cart}
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
