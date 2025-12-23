
import React, { useState } from 'react';
import { X, Check, Diamond, Loader2, CreditCard, ShieldCheck } from 'lucide-react';
import { PREMIUM_PRICE } from '../constants';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [step, setStep] = useState<'offer' | 'payment' | 'processing'>('offer');

  if (!isOpen) return null;

  const handleStartPayment = () => {
    setStep('payment');
  };

  const handleProcessPayment = () => {
    setStep('processing');
    setTimeout(() => {
      onSuccess();
      onClose();
    }, 2500);
  };

  const features = [
    "Unlimited Glow-Up Visualizations",
    "Detailed 90-Day Roadmap (Brands & Links)",
    "HD AI Image Generation & Downloads",
    "Personal Beauty Habit Tracker",
    "Downloadable PDF Full Reports",
    "Lifetime Access to AI Coach"
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        {step === 'offer' && (
          <div className="p-10 pt-16">
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-16 h-16 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500 mb-6 shadow-lg shadow-amber-100">
                <Diamond size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold text-black mb-2">Glow AI Lifetime Premium</h3>
              <p className="text-amber-600 font-bold text-sm tracking-widest uppercase">Unlock Full Transformation</p>
            </div>

            <div className="space-y-4 mb-10">
              {features.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-black">
                  <div className="w-5 h-5 rounded-full bg-green-50 text-green-500 flex items-center justify-center flex-shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="font-medium">{feat}</span>
                </div>
              ))}
            </div>

            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-between mb-8">
              <div>
                <p className="text-sm text-gray-600 font-medium">One-Time Payment</p>
                <p className="text-2xl font-bold text-black">{PREMIUM_PRICE}</p>
              </div>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                Lifetime Access
              </span>
            </div>

            <button 
              onClick={handleStartPayment}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-xl shadow-gray-200"
            >
              Get Premium Access
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">Safe & Secure 256-bit encryption. No recurring fees.</p>
          </div>
        )}

        {step === 'payment' && (
          <div className="p-10 pt-16 text-black">
            <h3 className="text-2xl font-serif font-bold text-black mb-8">Secure Checkout</h3>
            
            <div className="space-y-6 mb-10">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Cardholder Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-pink-400 outline-none transition-all text-black placeholder:text-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Card Number</label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="•••• •••• •••• ••••" 
                    className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-pink-400 outline-none transition-all pl-12 text-black placeholder:text-gray-300"
                  />
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Expiry Date</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY" 
                    className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-pink-400 outline-none transition-all text-black placeholder:text-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">CVV</label>
                  <input 
                    type="text" 
                    placeholder="•••" 
                    className="w-full px-5 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-pink-400 outline-none transition-all text-black placeholder:text-gray-300"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl mb-8">
              <ShieldCheck size={20} className="text-blue-500" />
              <p className="text-xs text-blue-900 font-medium">Your payment information is encrypted and secure.</p>
            </div>

            <button 
              onClick={handleProcessPayment}
              className="w-full py-4 bg-pink-500 text-white rounded-2xl font-bold text-lg hover:bg-pink-600 transition-all shadow-xl shadow-pink-100"
            >
              Pay {PREMIUM_PRICE}
            </button>
          </div>
        )}

        {step === 'processing' && (
          <div className="p-20 text-center flex flex-col items-center justify-center text-black">
            <Loader2 size={64} className="text-pink-500 animate-spin mb-8" />
            <h3 className="text-2xl font-serif font-bold text-black mb-4">Processing Payment...</h3>
            <p className="text-gray-500">Please do not refresh the page.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpgradeModal;
