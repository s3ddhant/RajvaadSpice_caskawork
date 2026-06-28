import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Heart, X, Trash2, ArrowRight, Minus, Plus } from "lucide-react";
import { CartItem, Product } from "../types";
import { IMAGES } from "../data";

interface NavbarProps {
  cart: CartItem[];
  wishlist: Product[];
  onRemoveFromCart: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveFromWishlist: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onOpenCheckout: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export default function Navbar({
  cart,
  wishlist,
  onRemoveFromCart,
  onUpdateQuantity,
  onRemoveFromWishlist,
  onMoveToCart,
  onOpenCheckout,
  onNavigateToSection,
}: NavbarProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-dark-maroon text-center py-2 px-4 text-xs font-serif tracking-[0.25em] text-antique-gold border-b border-royal-gold/10 z-50 relative">
        COMPLIMENTARY ROYAL DISPATCH ON ORDERS ABOVE ₹1,500 • PRE-ORDER EXCLUSIVE HARVESTS NOW
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-royal-burgundy/90 backdrop-blur-md border-b border-royal-gold/10 px-6 py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Identity Left */}
          <div 
            onClick={() => onNavigateToSection("hero")}
            className="cursor-pointer flex items-center gap-3 group"
          >
            <div className="relative h-11 w-11 md:h-14 md:w-14 overflow-hidden rounded-lg border border-royal-gold/30 shadow-md bg-royal-burgundy/80 flex-shrink-0 group-hover:border-royal-gold/80 transition-all duration-300">
              <img 
                src={IMAGES.navLogo} 
                alt="Rajvaad Royal Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none" />
            </div>
            <div className="text-left">
              <h1 className="font-serif text-xl md:text-2xl tracking-[0.2em] font-bold gold-text group-hover:text-white transition-all duration-300 leading-none">
                RAJVAAD
              </h1>
              <p className="font-serif text-[8px] md:text-[9px] tracking-[0.25em] text-antique-gold uppercase mt-1">
                Spices of Royal India
              </p>
            </div>
          </div>

          {/* Navigation Middle */}
          <nav className="hidden lg:flex items-center space-x-8">
            {[
              { id: "products", label: "THE COLLECTION" },
              { id: "about", label: "OUR HERITAGE" },
              { id: "why-rajvaad", label: "WHY RAJVAAD" },
              { id: "timeline", label: "THE CHRONOLOGY" },
              { id: "sommelier", label: "SPICE SOMMELIER" },
              { id: "gallery", label: "GALLERY" },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigateToSection(link.id)}
                className="text-xs tracking-[0.2em] text-warm-ivory/80 hover:text-royal-gold transition-colors duration-300 relative py-1 group font-sans"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-royal-gold group-hover:w-full group-hover:left-0 transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Utilities Right */}
          <div className="flex items-center space-x-6">
            
            {/* Wishlist Trigger */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 text-warm-ivory hover:text-royal-gold transition-colors duration-300"
              aria-label="Wishlist"
              id="wishlist-btn"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-antique-gold text-royal-burgundy font-serif font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-royal-burgundy">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-warm-ivory hover:text-royal-gold transition-colors duration-300"
              aria-label="Shopping Cart"
              id="cart-btn"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-royal-gold text-royal-burgundy font-serif font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center border border-royal-burgundy">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Wishlist Drawer */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-dark-maroon text-warm-ivory border-l border-royal-gold/20 p-6 shadow-2xl z-50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-royal-gold/10 pb-4 mb-6">
                  <div>
                    <h2 className="font-serif text-xl tracking-widest text-royal-gold uppercase">Your Imperial Desires</h2>
                    <p className="text-[10px] tracking-widest text-antique-gold font-serif mt-0.5 uppercase">Saved Spices ({wishlist.length})</p>
                  </div>
                  <button onClick={() => setIsWishlistOpen(false)} className="text-warm-ivory/60 hover:text-royal-gold transition-colors p-1" id="close-wishlist">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4 overflow-y-auto max-h-[70vh] pr-2">
                  {wishlist.length === 0 ? (
                    <div className="text-center py-12 text-warm-ivory/40">
                      <Heart className="w-12 h-12 mx-auto stroke-[1] mb-3 text-royal-gold/30" />
                      <p className="font-serif text-sm tracking-widest">NO SPICES PINNED TO WISHLIST</p>
                      <p className="text-xs mt-2 font-sans text-warm-ivory/50">Save products to compile your desired royal ingredients.</p>
                    </div>
                  ) : (
                    wishlist.map((product) => (
                      <div key={product.id} className="flex items-center space-x-4 p-3 bg-royal-burgundy/50 border border-royal-gold/10 rounded-[12px] group">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-[8px] border border-royal-gold/10"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1">
                          <h4 className="font-serif text-sm tracking-wide text-warm-ivory">{product.name}</h4>
                          <p className="text-xs text-antique-gold mt-1 font-serif">{product.weight} • ₹{product.price}</p>
                          <button
                            onClick={() => {
                              onMoveToCart(product);
                              setIsWishlistOpen(false);
                              setIsCartOpen(true);
                            }}
                            className="mt-2 text-[10px] tracking-widest text-royal-gold hover:text-white uppercase font-serif flex items-center gap-1"
                          >
                            Add to Cart <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveFromWishlist(product.id)}
                          className="text-warm-ivory/40 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {wishlist.length > 0 && (
                <div className="border-t border-royal-gold/10 pt-4 mt-6">
                  <button
                    onClick={() => {
                      wishlist.forEach((p) => onMoveToCart(p));
                      setIsWishlistOpen(false);
                      setIsCartOpen(true);
                    }}
                    className="w-full bg-transparent hover:bg-royal-gold border border-royal-gold hover:text-royal-burgundy py-3 text-xs tracking-[0.2em] uppercase font-serif transition-all duration-300 rounded-[8px] flex items-center justify-center gap-2"
                  >
                    Move All To Shahi Cart
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Slide-out Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-dark-maroon text-warm-ivory border-l border-royal-gold/20 p-6 shadow-2xl z-50 flex flex-col justify-between"
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-royal-gold/10 pb-4 mb-6">
                    <div>
                      <h2 className="font-serif text-xl tracking-widest text-royal-gold uppercase">Your Shahi Cart</h2>
                      <p className="text-[10px] tracking-widest text-antique-gold font-serif mt-0.5 uppercase">Selected Provisions ({cartCount})</p>
                    </div>
                    <button onClick={() => setIsCartOpen(false)} className="text-warm-ivory/60 hover:text-royal-gold transition-colors p-1" id="close-cart">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
                    {cart.length === 0 ? (
                      <div className="text-center py-16 text-warm-ivory/40">
                        <ShoppingBag className="w-12 h-12 mx-auto stroke-[1] mb-3 text-royal-gold/30" />
                        <p className="font-serif text-sm tracking-widest">YOUR CART IS VACANT</p>
                        <p className="text-xs mt-2 font-sans text-warm-ivory/50">Explore our luxury fields and select imperial spices to add here.</p>
                        <button
                          onClick={() => {
                            setIsCartOpen(false);
                            onNavigateToSection("products");
                          }}
                          className="mt-6 inline-block text-[11px] font-serif tracking-[0.25em] text-royal-gold hover:text-white uppercase underline"
                        >
                          Explore Spices Collection
                        </button>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div key={item.product.id} className="flex items-center space-x-4 p-3 bg-royal-burgundy/50 border border-royal-gold/10 rounded-[12px]">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-[8px] border border-royal-gold/10"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1">
                            <h4 className="font-serif text-sm tracking-wide text-warm-ivory">{item.product.name}</h4>
                            <p className="text-xs text-antique-gold mt-0.5 font-serif">{item.product.weight} • ₹{item.product.price}</p>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center space-x-2 mt-2">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="w-6 h-6 rounded-full border border-royal-gold/20 flex items-center justify-center hover:bg-royal-gold/10 text-warm-ivory/80 hover:text-royal-gold transition-all"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-serif font-semibold text-warm-ivory min-w-4 text-center">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="w-6 h-6 rounded-full border border-royal-gold/20 flex items-center justify-center hover:bg-royal-gold/10 text-warm-ivory/80 hover:text-royal-gold transition-all"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <p className="font-serif text-sm text-royal-gold">₹{item.product.price * item.quantity}</p>
                            <button
                              onClick={() => onRemoveFromCart(item.product.id)}
                              className="text-warm-ivory/40 hover:text-red-500 transition-colors p-1 mt-2 inline-block"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-royal-gold/10 pt-4 mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-sans text-warm-ivory/60 tracking-wider">Royal Courier Ingress</span>
                      <span className="text-xs font-serif text-antique-gold uppercase tracking-wider">FREE OF CHARGE</span>
                    </div>
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-sm font-serif tracking-widest text-warm-ivory">SUBTOTAL PROVISIONS</span>
                      <span className="text-xl font-serif text-royal-gold font-bold">₹{cartTotal}</span>
                    </div>

                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        onOpenCheckout();
                      }}
                      className="w-full bg-royal-gold hover:bg-white text-royal-burgundy hover:text-royal-burgundy py-3.5 text-xs tracking-[0.2em] uppercase font-serif transition-all duration-300 rounded-[8px] font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-royal-gold/20"
                    >
                      PROCEED TO ROYAL CHECKOUT <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[10px] text-center text-warm-ivory/50 mt-3 font-sans">
                      Secure payment options powered by state portals.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
