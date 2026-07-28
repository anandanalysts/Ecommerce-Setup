/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Product } from '../types';

interface CheckoutProps {
  items: Product[];
  onBack: () => void;
  notice?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack, notice }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const shipping = 0; // Free pickup
  const total = subtotal + shipping;
  const isEmpty = items.length === 0;

  const validate = (): boolean => {
    const nextErrors: FieldErrors = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!emailPattern.test(email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (phone.trim().length < 7) nextErrors.phone = 'Please enter a valid phone number.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (isEmpty) {
      setFormError('Your cart is empty. Add an item before checking out.');
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          productIds: items.map((item) => item.id),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.url) {
        throw new Error(data?.error || 'Unable to start secure payment. Please try again.');
      }

      window.location.href = data.url as string;
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  const inputClass = (hasError?: string) =>
    `w-full bg-transparent border-b py-3 text-[#2C2A26] placeholder-[#A8A29E] outline-none transition-colors ${
      hasError ? 'border-[#B4462F] focus:border-[#B4462F]' : 'border-[#D6D1C7] focus:border-[#2C2A26]'
    }`;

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
            <h1 className="text-3xl font-serif text-[#2C2A26] mb-4">Pickup Checkout</h1>
            <p className="text-sm text-[#5D5A53] mb-6 leading-relaxed">
              Enter your contact details for order pickup. You&apos;ll be redirected to our secure Stripe checkout to complete payment.
            </p>
            {notice && (
              <div role="status" className="mb-12 border border-[#D6D1C7] bg-[#EBE7DE] px-4 py-3 text-sm text-[#5D5A53]">
                {notice}
              </div>
            )}
            {!notice && <div className="mb-12" />}

            <form onSubmit={handleSubmit} noValidate className="space-y-12">
              <div>
                <h2 className="text-xl font-serif text-[#2C2A26] mb-6">Pickup Contact</h2>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Full name</label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className={inputClass(errors.name)}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && <p id="name-error" className="mt-2 text-xs text-[#B4462F]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Email address</label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className={inputClass(errors.email)}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && <p id="email-error" className="mt-2 text-xs text-[#B4462F]">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Phone number</label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 123-4567"
                      className={inputClass(errors.phone)}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && <p id="phone-error" className="mt-2 text-xs text-[#B4462F]">{errors.phone}</p>}
                  </div>
                </div>
              </div>

              {formError && (
                <div role="alert" className="border border-[#B4462F]/40 bg-[#B4462F]/5 px-4 py-3 text-sm text-[#B4462F]">
                  {formError}
                </div>
              )}

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting || isEmpty}
                  className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium transition-colors hover:bg-[#444] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Redirecting to Stripe…' : `Pay Now — $${total}`}
                </button>
                <p className="mt-4 text-center text-xs text-[#A8A29E]">Payments are securely processed by Stripe.</p>
              </div>
            </form>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:pl-12 lg:border-l border-[#D6D1C7]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-8">Order Summary</h2>

            {isEmpty ? (
              <p className="text-sm text-[#5D5A53]">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-6 mb-8">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-16 h-16 bg-[#EBE7DE] relative">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#2C2A26] text-white text-[10px] flex items-center justify-center rounded-full">1</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-serif text-[#2C2A26] text-base">{item.name}</h3>
                        <p className="text-xs text-[#A8A29E]">{item.category}</p>
                      </div>
                      <span className="text-sm text-[#5D5A53]">${item.price}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#D6D1C7] pt-6 space-y-2">
                  <div className="flex justify-between text-sm text-[#5D5A53]">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-[#5D5A53]">
                    <span>Pickup</span>
                    <span>Free</span>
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
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
