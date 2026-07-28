/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { getUserProfile, addOrder } from '../services/userStorage';

interface CheckoutProps {
  items: Product[];
  onBack: () => void;
}

type PaymentMethod = 'upi_id' | 'upi_qr' | 'cod';

const Checkout: React.FC<CheckoutProps> = ({ items, onBack }) => {
  const profile = getUserProfile();
  const defaultAddr = profile.addresses.find(a => a.isDefault) || profile.addresses[0];

  const [formData, setFormData] = useState({
    email: profile.email || '',
    newsletter: true,
    firstName: defaultAddr ? defaultAddr.firstName : (profile.name.split(' ')[0] || ''),
    lastName: defaultAddr ? defaultAddr.lastName : (profile.name.split(' ')[1] || ''),
    address: defaultAddr ? defaultAddr.address : '',
    apartment: defaultAddr ? (defaultAddr.apartment || '') : '',
    city: defaultAddr ? defaultAddr.city : 'Bengaluru',
    postalCode: defaultAddr ? defaultAddr.postalCode : '',
    upiId: profile.savedUpiId || ''
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(profile.defaultPaymentMethod || 'upi_id');
  const [upiVerified, setUpiVerified] = useState(!!profile.savedUpiId);
  const [isVerifyingUpi, setIsVerifyingUpi] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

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
    if (name === 'upiId') {
      setUpiVerified(false);
    }
  };

  const handleVerifyUpi = () => {
    if (!formData.upiId.includes('@')) return;
    setIsVerifyingUpi(true);
    setTimeout(() => {
      setIsVerifyingUpi(false);
      setUpiVerified(true);
    }, 600);
  };

  const handleCopyVpa = () => {
    navigator.clipboard.writeText('umamart@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedId = 'UMA-' + Math.floor(100000 + Math.random() * 900000);

    // Group items by ID
    const groupedItemsMap = new Map<string, { product: Product; quantity: number }>();
    items.forEach(item => {
      const existing = groupedItemsMap.get(item.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        groupedItemsMap.set(item.id, { product: item, quantity: 1 });
      }
    });

    const fullAddr = `${formData.address}${formData.apartment ? ', ' + formData.apartment : ''}, ${formData.city} - ${formData.postalCode}`;

    // Record order in storage
    addOrder({
      id: generatedId,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
      items: Array.from(groupedItemsMap.values()),
      totalAmount: total,
      paymentMethodLabel: getPaymentMethodLabel(),
      deliveryAddress: fullAddr,
      status: 'Processing'
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setOrderId(generatedId);
      setOrderPlaced(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  const getPaymentMethodLabel = () => {
    if (paymentMethod === 'upi_id') return `UPI ID (${formData.upiId || 'Direct UPI'})`;
    if (paymentMethod === 'upi_qr') return 'UPI QR Code Scan';
    return 'Cash on Delivery';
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
              <span>Payment Method:</span>
              <span className="font-medium text-[#2C2A26]">{getPaymentMethodLabel()}</span>
            </div>
            <div className="flex justify-between border-b border-[#D6D1C7]/60 pb-2">
              <span>Items Ordered:</span>
              <span className="font-medium text-[#2C2A26]">{items.length} items</span>
            </div>
            <div className="flex justify-between pt-1 font-medium text-[#2C2A26]">
              <span>Total Payable:</span>
              <span>₹{total} INR</span>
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
                     placeholder="Street address / House No. *" 
                     className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                   />
                   <input 
                     type="text" 
                     name="apartment"
                     value={formData.apartment}
                     onChange={handleInputChange}
                     placeholder="Apartment, suite, area landmark (optional)" 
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
                        placeholder="PIN code (6 digits) *" 
                        className="w-full bg-transparent border-b border-[#D6D1C7] py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26] transition-colors" 
                      />
                   </div>
                </div>
              </div>

               {/* Section 3: Indian Payment Methods */}
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Payment Method</h2>
                
                <div className="border border-[#D6D1C7] divide-y divide-[#D6D1C7] bg-[#EBE7DE]/40">
                   
                   {/* Option 1: UPI ID */}
                   <label className={`block p-5 cursor-pointer transition-colors ${paymentMethod === 'upi_id' ? 'bg-white/80' : 'hover:bg-white/40'}`}>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="paymentMethod" 
                              value="upi_id"
                              checked={paymentMethod === 'upi_id'}
                              onChange={() => setPaymentMethod('upi_id')}
                              className="accent-[#2C2A26]"
                            />
                            <span className="text-sm font-medium text-[#2C2A26]">UPI ID</span>
                         </div>
                         <div className="flex items-center gap-2 text-[10px] tracking-widest uppercase font-semibold text-[#5D5A53]">
                            <span>GPay</span>
                            <span>•</span>
                            <span>PhonePe</span>
                            <span>•</span>
                            <span>Paytm</span>
                         </div>
                      </div>

                      {paymentMethod === 'upi_id' && (
                        <div className="mt-4 pl-7 space-y-3 animate-fade-in-up">
                           <p className="text-xs text-[#5D5A53]">Enter your Virtual Payment Address (VPA):</p>
                           <div className="flex gap-2">
                             <input 
                               type="text" 
                               name="upiId"
                               required={paymentMethod === 'upi_id'}
                               value={formData.upiId}
                               onChange={handleInputChange}
                               placeholder="e.g. mobileNumber@upi, username@okaxis" 
                               className="flex-1 bg-white border border-[#D6D1C7] px-3 py-2 text-sm text-[#2C2A26] placeholder-[#A8A29E] outline-none focus:border-[#2C2A26]" 
                             />
                             <button
                               type="button"
                               onClick={handleVerifyUpi}
                               disabled={!formData.upiId || isVerifyingUpi}
                               className="px-4 py-2 bg-[#2C2A26] text-[#F5F2EB] text-xs uppercase tracking-wider disabled:opacity-50 hover:bg-[#433E38] transition-colors"
                             >
                               {isVerifyingUpi ? 'Verifying...' : upiVerified ? '✓ Verified' : 'Verify'}
                             </button>
                           </div>
                           {upiVerified && (
                             <p className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                               ✓ VPA verified. Payment request will be sent to your UPI app.
                             </p>
                           )}
                        </div>
                      )}
                   </label>

                   {/* Option 2: UPI QR Code */}
                   <label className={`block p-5 cursor-pointer transition-colors ${paymentMethod === 'upi_qr' ? 'bg-white/80' : 'hover:bg-white/40'}`}>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="paymentMethod" 
                              value="upi_qr"
                              checked={paymentMethod === 'upi_qr'}
                              onChange={() => setPaymentMethod('upi_qr')}
                              className="accent-[#2C2A26]"
                            />
                            <span className="text-sm font-medium text-[#2C2A26]">UPI QR Code</span>
                         </div>
                         <span className="text-xs text-[#A8A29E]">Scan with any UPI App</span>
                      </div>

                      {paymentMethod === 'upi_qr' && (
                        <div className="mt-4 pl-7 space-y-4 animate-fade-in-up">
                           <div className="bg-white p-4 border border-[#D6D1C7] inline-flex flex-col items-center gap-3">
                              {/* QR Code SVG Graphic */}
                              <div className="w-44 h-44 bg-[#2C2A26] p-2 flex flex-col items-center justify-center relative">
                                 <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
                                    {/* Corners */}
                                    <rect x="5" y="5" width="25" height="25" fill="#F5F2EB" />
                                    <rect x="9" y="9" width="17" height="17" fill="#2C2A26" />
                                    <rect x="13" y="13" width="9" height="9" fill="#F5F2EB" />

                                    <rect x="70" y="5" width="25" height="25" fill="#F5F2EB" />
                                    <rect x="74" y="9" width="17" height="17" fill="#2C2A26" />
                                    <rect x="78" y="13" width="9" height="9" fill="#F5F2EB" />

                                    <rect x="5" y="70" width="25" height="25" fill="#F5F2EB" />
                                    <rect x="9" y="74" width="17" height="17" fill="#2C2A26" />
                                    <rect x="13" y="78" width="9" height="9" fill="#F5F2EB" />

                                    {/* Mock QR dots */}
                                    <rect x="35" y="10" width="8" height="8" fill="#F5F2EB" />
                                    <rect x="48" y="10" width="8" height="8" fill="#F5F2EB" />
                                    <rect x="35" y="22" width="15" height="8" fill="#F5F2EB" />

                                    <rect x="10" y="35" width="8" height="12" fill="#F5F2EB" />
                                    <rect x="22" y="35" width="8" height="8" fill="#F5F2EB" />
                                    <rect x="35" y="35" width="30" height="8" fill="#F5F2EB" />
                                    <rect x="70" y="35" width="20" height="8" fill="#F5F2EB" />

                                    <rect x="10" y="50" width="18" height="8" fill="#F5F2EB" />
                                    <rect x="35" y="48" width="12" height="12" fill="#F5F2EB" />
                                    <rect x="52" y="48" width="18" height="8" fill="#F5F2EB" />
                                    <rect x="75" y="48" width="15" height="15" fill="#F5F2EB" />

                                    <rect x="35" y="65" width="25" height="8" fill="#F5F2EB" />
                                    <rect x="65" y="65" width="25" height="8" fill="#F5F2EB" />

                                    <rect x="35" y="78" width="12" height="14" fill="#F5F2EB" />
                                    <rect x="52" y="82" width="20" height="10" fill="#F5F2EB" />
                                    <rect x="78" y="78" width="12" height="14" fill="#F5F2EB" />
                                 </svg>
                                 <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="bg-white px-2 py-0.5 text-[10px] font-bold text-[#2C2A26] border border-[#2C2A26]">
                                      UPI
                                    </div>
                                 </div>
                              </div>

                              <div className="text-center">
                                 <p className="text-xs font-semibold text-[#2C2A26]">Scan & Pay ₹{total}</p>
                                 <p className="text-[11px] text-[#A8A29E] mt-0.5">UPI VPA: <span className="font-mono text-[#2C2A26]">umamart@upi</span></p>
                              </div>

                              <button
                                type="button"
                                onClick={handleCopyVpa}
                                className="text-[11px] uppercase tracking-wider text-[#2C2A26] underline font-medium hover:text-[#5D5A53]"
                              >
                                {copiedUpi ? 'Copied VPA!' : 'Copy VPA Address'}
                              </button>
                           </div>
                           <p className="text-xs text-[#5D5A53]">
                             Scan the QR code using BHIM, Paytm, PhonePe, or Google Pay to complete your payment instantly.
                           </p>
                        </div>
                      )}
                   </label>

                   {/* Option 3: Cash on Delivery */}
                   <label className={`block p-5 cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'bg-white/80' : 'hover:bg-white/40'}`}>
                      <div className="flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <input 
                              type="radio" 
                              name="paymentMethod" 
                              value="cod"
                              checked={paymentMethod === 'cod'}
                              onChange={() => setPaymentMethod('cod')}
                              className="accent-[#2C2A26]"
                            />
                            <span className="text-sm font-medium text-[#2C2A26]">Cash on Delivery (COD)</span>
                         </div>
                         <span className="text-xs text-emerald-800 font-medium">Pay on Doorstep</span>
                      </div>

                      {paymentMethod === 'cod' && (
                        <div className="mt-4 pl-7 text-xs text-[#5D5A53] space-y-2 animate-fade-in-up">
                           <p>Pay cash or scan courier UPI QR upon doorstep arrival.</p>
                           <p className="text-[#A8A29E]">No advance digital payment required.</p>
                        </div>
                      )}
                   </label>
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
                    `Place Order — ₹${total}`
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
                      <span className="text-sm font-medium text-[#2C2A26]">₹{item.price}</span>
                   </div>
                 ))}
              </div>
            )}

            <div className="border-t border-[#D6D1C7] pt-6 space-y-2">
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Subtotal</span>
                 <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-[#5D5A53]">
                 <span>Cold-Chain Express Delivery</span>
                 <span className="text-emerald-800 font-medium">Free</span>
              </div>
            </div>
            
            <div className="border-t border-[#D6D1C7] mt-6 pt-6">
               <div className="flex justify-between items-center">
                 <span className="font-serif text-xl text-[#2C2A26]">Total</span>
                 <div className="flex items-end gap-2">
                   <span className="text-xs text-[#A8A29E] mb-1">INR</span>
                   <span className="font-serif text-2xl text-[#2C2A26]">₹{total}</span>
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
