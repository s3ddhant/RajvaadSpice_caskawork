import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Sparkles, CreditCard, Landmark, CheckCircle, ArrowRight, Printer, ShieldCheck, ShoppingBag } from "lucide-react";
import { CartItem } from "../types";

interface CheckoutModalProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onClearCart: () => void;
}

export default function CheckoutModal({ cart, isOpen, onClose, onClearCart }: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    paymentMethod: "card"
  });

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [receiptNumber, setReceiptNumber] = useState<string>("");

  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const gst = Math.round(cartTotal * 0.18);
  const courierDispatch = cartTotal > 1500 ? 0 : 150;
  const royalGrandTotal = cartTotal + gst + courierDispatch;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.address) return;

    setIsProcessing(true);

    // Simulate luxury processing lag
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Generate a unique chronological order number
      const orderNum = "RV-" + Math.floor(100000 + Math.random() * 900000);
      setReceiptNumber(orderNum);
    }, 3000);
  };

  const handleReset = () => {
    onClearCart();
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="fixed inset-x-4 inset-y-12 md:inset-y-16 lg:inset-y-20 lg:max-w-4xl lg:mx-auto bg-royal-burgundy border border-royal-gold/25 rounded-[24px] shadow-2xl z-50 overflow-hidden flex flex-col md:flex-row"
          >
            
            {/* SUCCESS RECEIPT STATE */}
            {isSuccess ? (
              <div className="w-full h-full bg-[#FAF6F0] text-[#241A16] p-8 md:p-12 overflow-y-auto flex flex-col items-center justify-center relative">
                
                {/* Celebratory virtual golden sparkles */}
                <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-repeat bg-[size:40px_40px]"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='1' fill='%23D4AF37'/%3E%3C/svg%3E")`
                  }}
                />

                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-16 h-16 rounded-full bg-green-100 border border-green-500/30 flex items-center justify-center text-green-700 mb-6 shadow-lg"
                >
                  <CheckCircle className="w-8 h-8" />
                </motion.div>

                <h3 className="font-serif text-3xl text-[#3A0E12] font-semibold tracking-wide text-center uppercase">
                  Imperial Dispatch Initiated
                </h3>
                <p className="text-xs font-sans text-center text-[#241A16]/60 mt-2 max-w-sm">
                  Your request has been filed in the royal ledgers. Spices are being ground on the slow stone mills.
                </p>

                {/* Royal invoice detail card */}
                <div className="w-full max-w-md bg-[#F2EDE2] border border-[#D4AF37]/35 rounded-[16px] p-6 mt-8 shadow-inner relative overflow-hidden">
                  
                  {/* Decorative foil strip */}
                  <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent absolute top-0 left-0" />

                  <div className="flex justify-between items-center border-b border-[#241A16]/10 pb-4 mb-4">
                    <div>
                      <span className="text-[9px] font-serif text-antique-gold uppercase tracking-widest block font-bold">Ledger ID</span>
                      <span className="font-serif text-base text-[#3A0E12] font-semibold tracking-wider">{receiptNumber}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] font-serif text-antique-gold uppercase tracking-widest block font-bold">Chronology</span>
                      <span className="text-xs font-sans text-[#241A16]/80 font-medium">June 28, 2026</span>
                    </div>
                  </div>

                  {/* Purchased list */}
                  <div className="space-y-3 mb-6">
                    <span className="text-[10px] font-serif text-antique-gold uppercase tracking-widest font-bold block mb-1">PROVISIONS AUDITED</span>
                    {cart.map((item) => (
                      <div key={item.product.id} className="flex justify-between text-xs font-sans">
                        <span className="text-[#241A16]/80 flex-1 truncate">{item.product.name} (x{item.quantity})</span>
                        <span className="text-[#3A0E12] font-serif font-semibold pl-4">₹{item.product.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Invoice financial totals */}
                  <div className="border-t border-[#241A16]/10 pt-4 space-y-2 text-xs font-sans">
                    <div className="flex justify-between">
                      <span className="text-[#241A16]/60">Subtotal Provisions</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#241A16]/60">Royal GST Tariff (18%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#241A16]/60">Imperial Courier Delivery</span>
                      <span className="uppercase font-serif text-antique-gold font-bold">
                        {courierDispatch === 0 ? "FREE" : `₹${courierDispatch}`}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#241A16]/10 pt-3 text-sm font-serif font-bold text-[#3A0E12]">
                      <span className="tracking-wide">IMPERIAL TOTAL</span>
                      <span className="text-lg">₹{royalGrandTotal}</span>
                    </div>
                  </div>

                  {/* Delivery address brief */}
                  <div className="border-t border-[#241A16]/10 pt-4 mt-4 text-[11px] font-sans text-[#241A16]/60">
                    <span className="font-serif text-[9px] text-antique-gold font-bold uppercase block mb-1">SHIPPING PORT ADDRESS</span>
                    <p className="line-clamp-2 italic">{formData.fullName} — {formData.address}, {formData.city}, {formData.zipCode}</p>
                  </div>
                </div>

                {/* Bottom Receipt Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full max-w-md">
                  <button
                    onClick={() => window.print()}
                    className="flex-1 py-3 bg-[#FAF6F0] hover:bg-[#F2EDE2] border border-[#241A16]/20 text-[#241A16] rounded-[8px] text-xs font-serif tracking-widest uppercase font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" /> Print Ledger
                  </button>

                  <button
                    onClick={handleReset}
                    className="flex-1 py-3 bg-[#3A0E12] hover:bg-black text-[#FAF6F0] rounded-[8px] text-xs font-serif tracking-widest uppercase font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    id="finish-checkout"
                  >
                    Finish Provisions
                  </button>
                </div>

              </div>
            ) : (
              // EDITING STATE (FORM & SUMMARY SPLIT)
              <>
                {/* LEFT SIDE: SUMMARY CARD */}
                <div className="md:w-5/12 bg-dark-maroon/40 border-b md:border-b-0 md:border-r border-royal-gold/15 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-serif text-xs text-royal-gold tracking-widest uppercase font-medium">Order Overview</span>
                      <ShoppingBag className="w-5 h-5 text-royal-gold/60" />
                    </div>

                    {/* Simple cart scroll */}
                    <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-1 scrollbar-none mb-6">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex items-center space-x-3 text-xs">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-10 h-10 object-cover rounded-[6px] border border-royal-gold/10"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-serif text-warm-ivory truncate">{item.product.name}</h4>
                            <p className="text-[10px] text-antique-gold font-serif">Qty: {item.quantity} • ₹{item.product.price}</p>
                          </div>
                          <span className="font-serif text-royal-gold font-bold">₹{item.product.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial calculation list */}
                  <div className="border-t border-royal-gold/15 pt-5 space-y-2.5 text-xs">
                    <div className="flex justify-between text-warm-ivory/60">
                      <span>Subtotal Provisions</span>
                      <span>₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-warm-ivory/60">
                      <span>Royal GST Tariff (18%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <div className="flex justify-between text-warm-ivory/60">
                      <span>Imperial Courier Delivery</span>
                      <span>{courierDispatch === 0 ? "FREE" : `₹${courierDispatch}`}</span>
                    </div>
                    <div className="flex justify-between border-t border-royal-gold/15 pt-4 text-sm font-serif font-bold text-royal-gold">
                      <span className="tracking-widest">IMPERIAL TOTAL</span>
                      <span className="text-lg">₹{royalGrandTotal}</span>
                    </div>

                    <div className="mt-4 p-3 bg-royal-burgundy/40 border border-royal-gold/10 rounded-[8px] flex items-center space-x-2 text-[10px] text-antique-gold/90">
                      <ShieldCheck className="w-4 h-4 text-royal-gold shrink-0" />
                      <span>SECURE IMPERIAL PORT TRANSPORTS GATEWAY ACTIVE</span>
                    </div>
                  </div>
                </div>

                {/* RIGHT SIDE: FORM CHECKS */}
                <div className="md:w-7/12 p-6 md:p-8 overflow-y-auto max-h-full flex flex-col justify-between relative">
                  
                  {/* Close trigger top */}
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-warm-ivory/60 hover:text-royal-gold transition-colors p-1"
                    id="close-checkout"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <h4 className="font-serif text-xl tracking-widest text-royal-gold uppercase mb-1">Royal Dispatch details</h4>
                      <p className="text-[10px] tracking-widest text-antique-gold uppercase font-serif">Provide credentials for shipping routing</p>
                    </div>

                    {/* Inputs */}
                    <div className="space-y-3 pt-4">
                      <div>
                        <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-1 font-bold">Consignee Full Name *</label>
                        <input
                          required
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="e.g. Maharana Siddhant Bhandare"
                          className="w-full bg-dark-maroon/40 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3.5 py-2 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-1 font-bold">E-Scribe Email *</label>
                          <input
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="siddhant@royalpantry.in"
                            className="w-full bg-dark-maroon/40 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3.5 py-2 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-1 font-bold">Dispatch Contact *</label>
                          <input
                            required
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91 98765 43210"
                            className="w-full bg-dark-maroon/40 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3.5 py-2 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-1 font-bold">Consignment Destination Address *</label>
                        <textarea
                          required
                          rows={2}
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="Fort, Palace Ingress Gates, Suite VII"
                          className="w-full bg-dark-maroon/40 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3.5 py-2 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-1 font-bold">Imperial City *</label>
                          <input
                            required
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            placeholder="Jaipur"
                            className="w-full bg-dark-maroon/40 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3.5 py-2 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-1 font-bold">Ledger PIN *</label>
                          <input
                            required
                            type="text"
                            name="zipCode"
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            placeholder="302001"
                            className="w-full bg-dark-maroon/40 border border-royal-gold/15 text-warm-ivory placeholder-warm-ivory/30 px-3.5 py-2 rounded-[8px] text-xs focus:outline-none focus:border-royal-gold transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Payment Gateways Selection */}
                    <div className="pt-4 border-t border-royal-gold/10">
                      <label className="block text-[9px] font-serif text-royal-gold uppercase tracking-widest mb-2.5 font-bold">Royal Ingress Payment Gateways</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "card", label: "Imperial Card", icon: <CreditCard className="w-3.5 h-3.5 text-royal-gold shrink-0" /> },
                          { id: "upi", label: "Shahi UPI", icon: <Sparkles className="w-3.5 h-3.5 text-royal-gold shrink-0" /> },
                          { id: "net", label: "NetBanking", icon: <Landmark className="w-3.5 h-3.5 text-royal-gold shrink-0" /> }
                        ].map((item) => (
                          <button
                            type="button"
                            key={item.id}
                            onClick={() => setFormData({ ...formData, paymentMethod: item.id })}
                            className={`p-2.5 rounded-[8px] border text-[10px] font-serif tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
                              formData.paymentMethod === item.id
                                ? "bg-royal-gold text-royal-burgundy border-royal-gold font-bold"
                                : "bg-black/20 border-royal-gold/10 text-warm-ivory/70 hover:border-royal-gold/25"
                            }`}
                          >
                            {item.icon}
                            <span>{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Processing / Pay Button */}
                    <div className="pt-6">
                      <button
                        type="submit"
                        disabled={isProcessing}
                        className="w-full bg-royal-gold hover:bg-white text-royal-burgundy hover:text-royal-burgundy py-3.5 text-xs font-serif font-bold tracking-[0.25em] uppercase transition-all duration-300 rounded-[8px] flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 cursor-pointer"
                        id="submit-payment"
                      >
                        {isProcessing ? (
                          <>
                            <Sparkles className="w-4 h-4 animate-spin" /> auditing transactions scrolls...
                          </>
                        ) : (
                          <>
                            FORMULATE BILLING DISPATCH <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </div>
              </>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
