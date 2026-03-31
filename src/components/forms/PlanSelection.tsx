'use client';

import { useTransition, useState } from 'react';
import { Check, Star, ShieldCheck } from 'lucide-react';
import { createCheckoutSession } from '@/app/(protected)/dashboard/actions';

export function PlanSelection() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'annual'>('annual');
  const [isPending, startTransition] = useTransition();

  const handleCheckout = () => {
    startTransition(async () => {
      await createCheckoutSession(selectedPlan);
    });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      <header className="mb-10">
        <h1 className="text-3xl font-serif text-primary-dark mb-2">Complete Membership</h1>
        <p className="text-stone-500 font-light">
          You&apos;re almost there! Select a subscription plan to unlock score tracking, community jackpots, and your charity pledge.
        </p>
      </header>

      {/* Plan Selection Cards */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div 
          onClick={() => setSelectedPlan('monthly')}
          className={`relative p-8 rounded-2xl border-2 transition-all cursor-pointer ${
            selectedPlan === 'monthly' ? 'border-primary-dark bg-white shadow-lg' : 'border-stone-200 bg-stone-100 hover:border-stone-300'
          }`}
        >
          {selectedPlan === 'monthly' && (
            <div className="absolute top-4 right-4 bg-primary-dark text-white p-1 rounded-full">
              <Check className="w-4 h-4" />
            </div>
          )}
          <h3 className="font-serif text-xl text-stone-900 mb-2">Monthly Member</h3>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-4xl font-light text-primary-dark">£10</span>
            <span className="text-stone-500">/mo</span>
          </div>
          <ul className="space-y-3 text-sm text-stone-600">
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" /> 10% direct charity contribution</li>
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" /> Unlimited score logs</li>
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" /> 1x Monthly draw entry point</li>
          </ul>
        </div>

        <div 
          onClick={() => setSelectedPlan('annual')}
          className={`relative p-8 rounded-2xl border-2 transition-all cursor-pointer overflow-hidden ${
            selectedPlan === 'annual' ? 'border-accent-gold bg-primary-dark shadow-xl text-white' : 'border-stone-200 bg-white hover:border-stone-300'
          }`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -mr-8 -mt-8" />
          
          {selectedPlan === 'annual' && (
            <div className="absolute top-4 right-4 bg-accent-gold text-primary-dark p-1 rounded-full z-10">
              <Check className="w-4 h-4" />
            </div>
          )}
          
          <div className="flex justify-between items-start mb-2 relative z-10">
            <h3 className={`font-serif text-xl ${selectedPlan === 'annual' ? 'text-accent-gold' : 'text-stone-900'}`}>The Trust Tier</h3>
            <span className="bg-accent-gold/20 text-accent-gold px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider">Save 16%</span>
          </div>
          
          <div className="flex items-baseline gap-1 mb-6 relative z-10">
            <span className={`text-4xl font-light ${selectedPlan === 'annual' ? 'text-white' : 'text-primary-dark'}`}>£100</span>
            <span className={selectedPlan === 'annual' ? 'text-stone-400' : 'text-stone-500'}>/yr</span>
          </div>
          
          <ul className={`space-y-3 text-sm relative z-10 ${selectedPlan === 'annual' ? 'text-stone-300' : 'text-stone-600'}`}>
            <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" /> All monthly features</li>
            <li className="flex gap-2 items-start"><Star className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" /> Verified handicap integration</li>
            <li className="flex gap-2 items-start"><ShieldCheck className="w-4 h-4 text-accent-gold shrink-0 mt-0.5" /> Premium charity event access</li>
          </ul>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="font-semibold text-stone-900 mb-1 flex items-center gap-2">
              Payment via Stripe 
            </h4>
            <p className="text-sm text-stone-500">
              Your payment is secure and heavily encrypted.
            </p>
          </div>
          
          <button 
            onClick={handleCheckout}
            disabled={isPending}
            className="w-full md:w-auto px-8 py-4 bg-primary-dark text-white rounded-xl font-medium shadow-lg hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-w-[200px] flex justify-center"
          >
             {isPending ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Proceed to Checkout'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
