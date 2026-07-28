/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { UserProfile, SavedAddress, OrderRecord, Product } from '../types';
import { getUserProfile, saveUserProfile, getOrders, toggleWishlistItem } from '../services/userStorage';
import { PRODUCTS } from '../constants';

interface UserDashboardProps {
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  activeTab?: 'profile' | 'addresses' | 'orders' | 'favorites' | 'payment';
}

const UserDashboard: React.FC<UserDashboardProps> = ({ onBack, onAddToCart, activeTab = 'profile' }) => {
  const [profile, setProfile] = useState<UserProfile>(getUserProfile());
  const [orders, setOrders] = useState<OrderRecord[]>(getOrders());
  const [currentTab, setCurrentTab] = useState<'profile' | 'addresses' | 'orders' | 'favorites' | 'payment'>(activeTab);

  // Form states for profile edit
  const [profileForm, setProfileForm] = useState({
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    preferredSlot: profile.preferredSlot,
    savedUpiId: profile.savedUpiId,
    defaultPaymentMethod: profile.defaultPaymentMethod
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New address form state
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [newAddr, setNewAddr] = useState<Omit<SavedAddress, 'id'>>({
    title: 'Home',
    firstName: profile.name.split(' ')[0] || '',
    lastName: profile.name.split(' ')[1] || '',
    address: '',
    apartment: '',
    city: 'Bengaluru',
    postalCode: '',
    isDefault: false
  });

  useEffect(() => {
    setProfile(getUserProfile());
    setOrders(getOrders());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...profile,
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
      preferredSlot: profileForm.preferredSlot,
      savedUpiId: profileForm.savedUpiId,
      defaultPaymentMethod: profileForm.defaultPaymentMethod
    };
    saveUserProfile(updated);
    setProfile(updated);
    showToast('Profile details saved successfully!');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.address || !newAddr.city || !newAddr.postalCode) return;

    const created: SavedAddress = {
      ...newAddr,
      id: 'addr_' + Date.now(),
    };

    let updatedAddresses = [...profile.addresses];
    if (created.isDefault) {
      updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
    }
    updatedAddresses.push(created);

    const updatedProfile = { ...profile, addresses: updatedAddresses };
    saveUserProfile(updatedProfile);
    setProfile(updatedProfile);
    setShowAddressModal(false);
    setNewAddr({
      title: 'Home',
      firstName: profile.name.split(' ')[0] || '',
      lastName: profile.name.split(' ')[1] || '',
      address: '',
      apartment: '',
      city: 'Bengaluru',
      postalCode: '',
      isDefault: false
    });
    showToast('New delivery address saved!');
  };

  const handleSetDefaultAddress = (id: string) => {
    const updatedAddresses = profile.addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    }));
    const updatedProfile = { ...profile, addresses: updatedAddresses };
    saveUserProfile(updatedProfile);
    setProfile(updatedProfile);
    showToast('Default delivery address updated.');
  };

  const handleDeleteAddress = (id: string) => {
    const updatedAddresses = profile.addresses.filter(a => a.id !== id);
    const updatedProfile = { ...profile, addresses: updatedAddresses };
    saveUserProfile(updatedProfile);
    setProfile(updatedProfile);
    showToast('Address removed.');
  };

  const handleRemoveFavorite = (productId: string) => {
    const updated = toggleWishlistItem(productId);
    setProfile(updated);
    showToast('Item removed from saved favorites.');
  };

  const handleReorder = (order: OrderRecord) => {
    order.items.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        onAddToCart(item.product);
      }
    });
    showToast(`Added ${order.items.length} item types to cart!`);
  };

  const savedProducts = PRODUCTS.filter(p => profile.savedItemIds.includes(p.id));

  return (
    <div className="min-h-screen pt-28 pb-24 px-6 bg-[#F5F2EB] animate-fade-in-up">
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-[#2C2A26] text-[#F5F2EB] px-6 py-3 shadow-xl border border-[#D6D1C7] text-sm font-medium flex items-center gap-3 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          {toastMessage}
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Shop
        </button>

        {/* Dashboard Header Banner */}
        <div className="bg-[#EBE7DE] border border-[#D6D1C7] p-8 md:p-10 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
             <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] block mb-2">Member Dashboard</span>
             <h1 className="text-3xl md:text-4xl font-serif text-[#2C2A26]">{profile.name}</h1>
             <p className="text-sm text-[#5D5A53] mt-1 font-light">{profile.email} • {profile.phone}</p>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-[#D6D1C7] pt-4 md:pt-0 md:pl-8">
             <div className="text-center">
               <span className="text-2xl font-serif text-[#2C2A26] block">{orders.length}</span>
               <span className="text-[10px] uppercase tracking-widest text-[#A8A29E]">Orders</span>
             </div>
             <div className="w-px h-8 bg-[#D6D1C7]"></div>
             <div className="text-center">
               <span className="text-2xl font-serif text-[#2C2A26] block">{profile.addresses.length}</span>
               <span className="text-[10px] uppercase tracking-widest text-[#A8A29E]">Addresses</span>
             </div>
             <div className="w-px h-8 bg-[#D6D1C7]"></div>
             <div className="text-center">
               <span className="text-2xl font-serif text-[#2C2A26] block">{savedProducts.length}</span>
               <span className="text-[10px] uppercase tracking-widest text-[#A8A29E]">Favorites</span>
             </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-[#D6D1C7] mb-10 flex overflow-x-auto gap-8 no-scrollbar">
           <button
             onClick={() => setCurrentTab('profile')}
             className={`pb-4 text-xs font-medium uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
               currentTab === 'profile' ? 'border-[#2C2A26] text-[#2C2A26]' : 'border-transparent text-[#A8A29E] hover:text-[#5D5A53]'
             }`}
           >
             Personal Details
           </button>
           <button
             onClick={() => setCurrentTab('addresses')}
             className={`pb-4 text-xs font-medium uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
               currentTab === 'addresses' ? 'border-[#2C2A26] text-[#2C2A26]' : 'border-transparent text-[#A8A29E] hover:text-[#5D5A53]'
             }`}
           >
             Saved Addresses ({profile.addresses.length})
           </button>
           <button
             onClick={() => setCurrentTab('payment')}
             className={`pb-4 text-xs font-medium uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
               currentTab === 'payment' ? 'border-[#2C2A26] text-[#2C2A26]' : 'border-transparent text-[#A8A29E] hover:text-[#5D5A53]'
             }`}
           >
             UPI & Payment
           </button>
           <button
             onClick={() => setCurrentTab('orders')}
             className={`pb-4 text-xs font-medium uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
               currentTab === 'orders' ? 'border-[#2C2A26] text-[#2C2A26]' : 'border-transparent text-[#A8A29E] hover:text-[#5D5A53]'
             }`}
           >
             Order History ({orders.length})
           </button>
           <button
             onClick={() => setCurrentTab('favorites')}
             className={`pb-4 text-xs font-medium uppercase tracking-widest whitespace-nowrap border-b-2 transition-colors ${
               currentTab === 'favorites' ? 'border-[#2C2A26] text-[#2C2A26]' : 'border-transparent text-[#A8A29E] hover:text-[#5D5A53]'
             }`}
           >
             Saved Items ({savedProducts.length})
           </button>
        </div>

        {/* TAB 1: Personal Details */}
        {currentTab === 'profile' && (
          <div className="max-w-2xl bg-[#EBE7DE]/30 p-8 border border-[#D6D1C7]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-2">Edit Account Information</h2>
            <p className="text-sm text-[#5D5A53] mb-8">Your saved contact information will automatically pre-fill at checkout.</p>

            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Full Name</label>
                <input 
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full bg-white border border-[#D6D1C7] p-3 text-sm text-[#2C2A26] outline-none focus:border-[#2C2A26]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Email Address</label>
                    <input 
                      type="email"
                      required
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      className="w-full bg-white border border-[#D6D1C7] p-3 text-sm text-[#2C2A26] outline-none focus:border-[#2C2A26]"
                    />
                 </div>
                 <div>
                    <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Phone Number</label>
                    <input 
                      type="text"
                      required
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full bg-white border border-[#D6D1C7] p-3 text-sm text-[#2C2A26] outline-none focus:border-[#2C2A26]"
                    />
                 </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Preferred Delivery Slot</label>
                <select
                  value={profileForm.preferredSlot}
                  onChange={(e) => setProfileForm({ ...profileForm, preferredSlot: e.target.value })}
                  className="w-full bg-white border border-[#D6D1C7] p-3 text-sm text-[#2C2A26] outline-none focus:border-[#2C2A26]"
                >
                  <option value="Morning 8:00 AM – 11:00 AM">Morning 8:00 AM – 11:00 AM</option>
                  <option value="Afternoon 12:00 PM – 3:00 PM">Afternoon 12:00 PM – 3:00 PM</option>
                  <option value="Evening 5:00 PM – 8:00 PM">Evening 5:00 PM – 8:00 PM</option>
                </select>
              </div>

              <div className="pt-4">
                 <button
                   type="submit"
                   className="py-4 px-8 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-medium hover:bg-[#433E38] transition-colors"
                 >
                   Save Profile Details
                 </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: Saved Addresses */}
        {currentTab === 'addresses' && (
          <div>
            <div className="flex justify-between items-center mb-8">
               <div>
                  <h2 className="text-xl font-serif text-[#2C2A26]">Saved Delivery Addresses</h2>
                  <p className="text-sm text-[#5D5A53]">Manage doorstep delivery locations for organic produce.</p>
               </div>
               <button
                 onClick={() => setShowAddressModal(!showAddressModal)}
                 className="py-3 px-6 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-medium hover:bg-[#433E38] transition-colors"
               >
                 {showAddressModal ? 'Close Form' : '+ Add New Address'}
               </button>
            </div>

            {/* Add Address Form Drawer/Box */}
            {showAddressModal && (
              <form onSubmit={handleAddAddress} className="bg-[#EBE7DE] p-8 border border-[#D6D1C7] mb-8 space-y-6 max-w-2xl animate-fade-in-up">
                <h3 className="text-lg font-serif text-[#2C2A26]">New Address Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-1">Label (e.g. Home, Work)</label>
                    <input 
                      type="text"
                      required
                      value={newAddr.title}
                      onChange={(e) => setNewAddr({ ...newAddr, title: e.target.value })}
                      placeholder="Home"
                      className="w-full bg-white border border-[#D6D1C7] p-3 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-1">Recipient First Name</label>
                    <input 
                      type="text"
                      required
                      value={newAddr.firstName}
                      onChange={(e) => setNewAddr({ ...newAddr, firstName: e.target.value })}
                      className="w-full bg-white border border-[#D6D1C7] p-3 text-sm outline-none"
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-1">Street Address / House No.</label>
                   <input 
                     type="text"
                     required
                     value={newAddr.address}
                     onChange={(e) => setNewAddr({ ...newAddr, address: e.target.value })}
                     placeholder="e.g. 100 Feet Road, Indiranagar"
                     className="w-full bg-white border border-[#D6D1C7] p-3 text-sm outline-none"
                   />
                </div>

                <div>
                   <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-1">Apartment, Suite, Landmark (Optional)</label>
                   <input 
                     type="text"
                     value={newAddr.apartment}
                     onChange={(e) => setNewAddr({ ...newAddr, apartment: e.target.value })}
                     placeholder="e.g. Apt 402, Near Metro Station"
                     className="w-full bg-white border border-[#D6D1C7] p-3 text-sm outline-none"
                   />
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-1">City</label>
                     <input 
                       type="text"
                       required
                       value={newAddr.city}
                       onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                       className="w-full bg-white border border-[#D6D1C7] p-3 text-sm outline-none"
                     />
                   </div>
                   <div>
                     <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-1">PIN Code (6 digits)</label>
                     <input 
                       type="text"
                       required
                       value={newAddr.postalCode}
                       onChange={(e) => setNewAddr({ ...newAddr, postalCode: e.target.value })}
                       placeholder="560001"
                       className="w-full bg-white border border-[#D6D1C7] p-3 text-sm outline-none"
                     />
                   </div>
                </div>

                <div className="flex items-center gap-2">
                   <input 
                     type="checkbox"
                     id="isDefault"
                     checked={newAddr.isDefault}
                     onChange={(e) => setNewAddr({ ...newAddr, isDefault: e.target.checked })}
                     className="accent-[#2C2A26]"
                   />
                   <label htmlFor="isDefault" className="text-sm text-[#5D5A53]">Set as primary default address</label>
                </div>

                <button
                  type="submit"
                  className="py-3 px-6 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-medium"
                >
                  Save Address
                </button>
              </form>
            )}

            {/* Address Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {profile.addresses.map((addr) => (
                <div key={addr.id} className="bg-white p-6 border border-[#D6D1C7] relative flex flex-col justify-between">
                   <div>
                      <div className="flex items-center justify-between mb-4">
                         <span className="font-serif text-lg text-[#2C2A26] font-medium">{addr.title}</span>
                         {addr.isDefault && (
                           <span className="text-[10px] uppercase tracking-widest bg-[#2C2A26] text-[#F5F2EB] px-2 py-1 font-semibold">
                             Default
                           </span>
                         )}
                      </div>
                      <p className="text-sm font-medium text-[#2C2A26] mb-1">{addr.firstName} {addr.lastName}</p>
                      <p className="text-sm text-[#5D5A53] font-light leading-relaxed">
                        {addr.address}{addr.apartment ? `, ${addr.apartment}` : ''}
                      </p>
                      <p className="text-sm text-[#5D5A53] font-light">{addr.city} — {addr.postalCode}</p>
                   </div>

                   <div className="border-t border-[#D6D1C7] mt-6 pt-4 flex items-center justify-between text-xs">
                      {!addr.isDefault ? (
                        <button 
                          onClick={() => handleSetDefaultAddress(addr.id)}
                          className="text-[#2C2A26] font-medium underline uppercase tracking-wider hover:opacity-70"
                        >
                          Make Default
                        </button>
                      ) : (
                        <span className="text-[#A8A29E] uppercase tracking-wider">Primary Address</span>
                      )}

                      <button 
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="text-red-700 font-medium uppercase tracking-wider hover:opacity-70"
                      >
                        Remove
                      </button>
                   </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: UPI & Payment */}
        {currentTab === 'payment' && (
          <div className="max-w-2xl bg-[#EBE7DE]/30 p-8 border border-[#D6D1C7]">
            <h2 className="text-xl font-serif text-[#2C2A26] mb-2">Saved Payment & UPI Details</h2>
            <p className="text-sm text-[#5D5A53] mb-8">Configure your primary Indian payment options for seamless checkout.</p>

            <form onSubmit={handleProfileSubmit} className="space-y-6">
               <div>
                  <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Saved UPI Virtual Payment Address (VPA)</label>
                  <input 
                    type="text"
                    value={profileForm.savedUpiId}
                    onChange={(e) => setProfileForm({ ...profileForm, savedUpiId: e.target.value })}
                    placeholder="e.g. mobile@upi, name@okaxis"
                    className="w-full bg-white border border-[#D6D1C7] p-3 text-sm text-[#2C2A26] outline-none focus:border-[#2C2A26] font-mono"
                  />
                  <p className="text-xs text-[#A8A29E] mt-1">Supports Google Pay, PhonePe, Paytm, BHIM, and Axis/HDFC/ICICI UPI.</p>
               </div>

               <div>
                  <label className="block text-xs uppercase tracking-widest text-[#A8A29E] mb-2">Default Payment Choice</label>
                  <div className="space-y-3">
                     <label className="flex items-center gap-3 p-3 bg-white border border-[#D6D1C7] cursor-pointer">
                        <input 
                          type="radio" 
                          name="defaultPaymentMethod" 
                          value="upi_id"
                          checked={profileForm.defaultPaymentMethod === 'upi_id'}
                          onChange={() => setProfileForm({ ...profileForm, defaultPaymentMethod: 'upi_id' })}
                          className="accent-[#2C2A26]"
                        />
                        <span className="text-sm font-medium text-[#2C2A26]">Direct UPI ID Payment</span>
                     </label>

                     <label className="flex items-center gap-3 p-3 bg-white border border-[#D6D1C7] cursor-pointer">
                        <input 
                          type="radio" 
                          name="defaultPaymentMethod" 
                          value="upi_qr"
                          checked={profileForm.defaultPaymentMethod === 'upi_qr'}
                          onChange={() => setProfileForm({ ...profileForm, defaultPaymentMethod: 'upi_qr' })}
                          className="accent-[#2C2A26]"
                        />
                        <span className="text-sm font-medium text-[#2C2A26]">UPI QR Code Scan</span>
                     </label>

                     <label className="flex items-center gap-3 p-3 bg-white border border-[#D6D1C7] cursor-pointer">
                        <input 
                          type="radio" 
                          name="defaultPaymentMethod" 
                          value="cod"
                          checked={profileForm.defaultPaymentMethod === 'cod'}
                          onChange={() => setProfileForm({ ...profileForm, defaultPaymentMethod: 'cod' })}
                          className="accent-[#2C2A26]"
                        />
                        <span className="text-sm font-medium text-[#2C2A26]">Cash on Delivery (COD)</span>
                     </label>
                  </div>
               </div>

               <button
                 type="submit"
                 className="py-4 px-8 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-medium hover:bg-[#433E38] transition-colors"
               >
                 Save Payment Preferences
               </button>
            </form>
          </div>
        )}

        {/* TAB 4: Order History */}
        {currentTab === 'orders' && (
          <div>
            <div className="mb-8">
               <h2 className="text-xl font-serif text-[#2C2A26]">Order History & Deliveries</h2>
               <p className="text-sm text-[#5D5A53]">Track your fresh organic produce orders.</p>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white p-12 text-center border border-[#D6D1C7]">
                 <p className="text-base text-[#5D5A53] mb-4">No order history found yet.</p>
                 <button onClick={onBack} className="px-6 py-3 bg-[#2C2A26] text-[#F5F2EB] text-xs uppercase tracking-widest">
                   Explore Fresh Produce
                 </button>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((ord) => (
                  <div key={ord.id} className="bg-white border border-[#D6D1C7] p-6 md:p-8">
                     <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#D6D1C7] gap-4">
                        <div>
                           <div className="flex items-center gap-3 mb-1">
                              <span className="font-mono text-base font-medium text-[#2C2A26]">#{ord.id}</span>
                              <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 border ${
                                ord.status === 'Delivered' 
                                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                                  : ord.status === 'In Transit'
                                  ? 'bg-blue-50 text-blue-800 border-blue-300'
                                  : 'bg-amber-50 text-amber-800 border-amber-300'
                              }`}>
                                {ord.status}
                              </span>
                           </div>
                           <p className="text-xs text-[#A8A29E]">Placed on {ord.date} • {ord.paymentMethodLabel}</p>
                        </div>

                        <div className="flex items-center gap-4">
                           <div className="text-right">
                              <span className="text-xs text-[#A8A29E] block">Total Amount</span>
                              <span className="font-serif text-xl font-medium text-[#2C2A26]">₹{ord.totalAmount}</span>
                           </div>

                           <button
                             onClick={() => handleReorder(ord)}
                             className="px-4 py-2 bg-[#2C2A26] text-[#F5F2EB] text-xs uppercase tracking-wider hover:bg-[#433E38] transition-colors"
                           >
                             Buy Again
                           </button>
                        </div>
                     </div>

                     {/* Item list */}
                     <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ord.items.map((it, idx) => (
                          <div key={idx} className="flex gap-4 items-center bg-[#F5F2EB]/50 p-3">
                             <img src={it.product.imageUrl} alt={it.product.name} className="w-12 h-12 object-cover bg-[#EBE7DE]" />
                             <div>
                               <p className="text-sm font-serif font-medium text-[#2C2A26]">{it.product.name}</p>
                               <p className="text-xs text-[#5D5A53]">Qty: {it.quantity} • ₹{it.product.price} each</p>
                             </div>
                          </div>
                        ))}
                     </div>

                     <div className="mt-4 pt-3 text-xs text-[#5D5A53] border-t border-[#D6D1C7]/40">
                        <span className="font-medium">Delivery to:</span> {ord.deliveryAddress}
                     </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Saved Items / Favorites */}
        {currentTab === 'favorites' && (
          <div>
            <div className="mb-8">
               <h2 className="text-xl font-serif text-[#2C2A26]">Saved Organic Favorites</h2>
               <p className="text-sm text-[#5D5A53]">Your curated list of pantry staples and farm produce.</p>
            </div>

            {savedProducts.length === 0 ? (
               <div className="bg-white p-12 text-center border border-[#D6D1C7]">
                  <p className="text-base text-[#5D5A53] mb-4">No saved items in your list yet.</p>
                  <button onClick={onBack} className="px-6 py-3 bg-[#2C2A26] text-[#F5F2EB] text-xs uppercase tracking-widest">
                    Browse Market Catalog
                  </button>
               </div>
            ) : (
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                 {savedProducts.map((p) => (
                   <div key={p.id} className="bg-white border border-[#D6D1C7] p-6 flex flex-col justify-between">
                      <div>
                         <div className="aspect-square bg-[#EBE7DE] overflow-hidden mb-4 relative">
                            <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                            <button
                              onClick={() => handleRemoveFavorite(p.id)}
                              title="Remove from favorites"
                              className="absolute top-3 right-3 bg-white/90 p-2 rounded-full text-[#2C2A26] hover:bg-white shadow-sm"
                            >
                              ✕
                            </button>
                         </div>
                         <span className="text-[10px] font-bold uppercase tracking-widest text-[#A8A29E]">{p.category}</span>
                         <h3 className="font-serif text-lg font-medium text-[#2C2A26]">{p.name}</h3>
                         <p className="text-xs text-[#5D5A53] mt-1 line-clamp-2">{p.description}</p>
                         <span className="text-base font-medium text-[#2C2A26] block mt-3">₹{p.price}</span>
                      </div>

                      <button
                        onClick={() => {
                          onAddToCart(p);
                          showToast(`Added ${p.name} to cart!`);
                        }}
                        className="w-full mt-6 py-3 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-xs font-medium hover:bg-[#433E38] transition-colors"
                      >
                        Add to Cart
                      </button>
                   </div>
                 ))}
               </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default UserDashboard;
