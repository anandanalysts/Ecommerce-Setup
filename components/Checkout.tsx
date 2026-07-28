/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { Product } from '../types';

interface CheckoutProps {
  items: Product[];
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack }) => {
  const [formData, setFormData] = useState({
    email: '',
    newsletter: true,
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    postalCode: '',
    cardNumber: '',
    expiration: '',
    securityCode: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setOrderId('UMA-' + Math.floor(100000 + Math.random() * 900000));
      setOrderPlaced(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-28 pb-24 px-6 bg-[#F5F2EB] animate-fade-in-up flex items-center justify-center">
        <div className="max-w-xl w-full bg-[#EBE7DE] p-8 md:p-12 text-center border border-[#D6D1C7]">
          <div className="w-16 h-16 bg-[#2C2A26] text-[#F5F2EB] rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-serif">
            ✓
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] block mb-2">Order Confirmed</span>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2C2A26] mb-4">Thank You for Your Order</h1>
          <p className="text-sm text-[#5D5A53] mb-8">
            Order <span className="font-mono text-[#2C2A26] font-medium">#{orderId}</span> has been placed successfully. A confirmation email has been sent to <span className="text-[#2C2A26] font-medium">{formData.email || 'your email'}</span>.
          </p>

          <div className="bg-[#F5F2EB] p-6 text-left mb-8 space-y-3 text-sm text-[#5D5A53]">
            <div className="flex justify-between border-b border-[#D6D1C7]/60 pb-2">
              <span>Estimated Fresh Delivery:</span>
              <span className="font-medium text-[#2C2A26]">Tomorrow, 8:00 AM – 11:00 AM</span>
            </div>
            <div className="flex justify-between border-b border-[#D6D1C7]/60 pb-2">
              <span>Items Ordered:</span>
              <span className="font-medium text-[#2C2A26]">{items.length} items</span>
            </div>
            <div className="flex justify-between pt-1 font-medium text-[#2C2A26]">
              <span>Total Paid:</span>
              <span>${total} USD</span>
            </div>
          </div>

          <button
            onClick={onBack}
            className="w-full py-4 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-medium hover:bg-[#433E38] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 px-6 bg-[#F5F2EB] animate-fade-in-up">
      <div className="max-w-6xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-12"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Shop
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left Column: Form */}
          <div>
            <h1 className="text-3xl font-serif text-[#2C2A26] mb-2">Checkout</h1>
            <p className="text-sm text-[#5D5A53] mb-10">Complete your order for fresh organic groceries.</p>
            
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Section 1: Contact */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Contact Information</h2>
                <div className="space-y-4">
                   <input 
                     type="email" 
                     name="email"
                     required
                     value={formData.email}
                     onChange={handleInputChange}
                     placeholder="Email address *" 
                     className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                   />
                   <div className="flex items-center gap-2 pt-2">
                     <input 
                       type="checkbox" 
                       id="newsletter" 
                       name="newsletter"
                       checked={formData.newsletter}
                       onChange={handleInputChange}
                       className="accent-[#2C2A26] cursor-pointer" 
                     />
                     <label htmlFor="newsletter" className="text-sm text-[#5D5A53] cursor-pointer">Email me with weekly fresh harvest arrivals</label>
                   </div>
                </div>
              </div>

              {/* Section 2: Shipping */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Delivery Address</h2>
                <div className="space-y-4">
                   <div className="grid grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="First name *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                      <input 
                        type="text" 
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Last name *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                   </div>
                   <input 
                     type="text" 
                     name="address"
                     required
                     value={formData.address}
                     onChange={handleInputChange}
                     placeholder="Street address *" 
                     className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                   />
                   <input 
                     type="text" 
                     name="apartment"
                     value={formData.apartment}
                     onChange={handleInputChange}
                     placeholder="Apartment, suite, unit (optional)" 
                     className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                   />
                   <div className="grid grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="City *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                      <input 
                        type="text" 
                        name="postalCode"
                        required
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        placeholder="Postal code *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                   </div>
                </div>
              </div>

               {/* Section 3: Payment */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Payment Method</h2>
                <div className="p-6 border border-[#D6D1C7] bg-white/50 space-y-4">
                   <p className="text-xs uppercase tracking-widest text-[#A8A29E]">Encrypted Secure Checkout</p>
                   <input 
                     type="text" 
                     name="cardNumber"
                     required
                     value={formData.cardNumber}
                     onChange={handleInputChange}
                     placeholder="Card number (16 digits) *" 
                     className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors font-mono" 
                   />
                   <div className="grid grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        name="expiration"
                        required
                        value={formData.expiration}
                        onChange={handleInputChange}
                        placeholder="MM/YY *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                      <input 
                        type="text" 
                        name="securityCode"
                        required
                        value={formData.securityCode}
                        onChange={handleInputChange}
                        placeholder="CVC *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors font-mono" 
                      />
                   </div>
                </div>
              </div>

              <div>
                <button 
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                  className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium hover:bg-[#433E38] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      Processing Fresh Order...
                    </>
                  ) : (
                    `Place Order — $${total}`
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:pl-12 lg:border-l border-[#D6D1C7]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-8">Order Summary ({items.length})</h2>
            
            {items.length === 0 ? (
              <p className="text-sm text-[#A8A29E]">Your cart is currently empty.</p>
            ) : (
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                 {items.map((item, idx) => (
                   <div key={idx} className="flex gap-4 items-center">
                      <div className="w-16 h-16 bg-[#EBE7DE] relative flex-shrink-0">
                         <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                         <h3 className="font-serif text-[#2C2A26] text-base">{item.name}</h3>
                         <p className="text-xs text-[#A8A29E]">{item.category}</p>
                      </div>
                      <span className="text-sm font-medium text-[#2C2A26]">${item.price}</span>
                   </div>
                 ))}
              </div>
            )}

            <div className="border-t border-[#D6D1C7] pt-6 space-y-2">
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Subtotal</span>
                 <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Cold-Chain Shipping</span>
                 <span className="text-emerald-800 font-medium">Free</span>
              </div>
            </div>
            
            <div className="border-t border-[#D6D1C7] mt-6 pt-6">
               <div className="flex justify-between items-center">
                 <span className="font-serif text-xl text-[#2C2A26]">Total</span>
                 <div className="flex items-end gap-2">
                   <span className="text-xs text-[#A8A29E] mb-1">USD</span>
                   <span className="font-serif text-2xl text-[#2C2A26]">${total}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
