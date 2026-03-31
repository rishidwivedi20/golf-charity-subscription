'use client';

import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);
  const containerRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const features = [
    'Monthly draw entry based on your 5 scores',
    'Minimum 10% direct charity contribution',
    'Unlimited score logging and tracking',
    'Access to premium charity event directory',
    'Cancel or modify anytime',
  ];

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-stone-100 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-primary-dark mb-6">
            Priced For Impact
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto mb-10 text-lg">
            Choose how you want to support your favourite causes while competing for the monthly community jackpot.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-primary-dark' : 'text-stone-400'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-16 h-8 rounded-full bg-stone-300 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-offset-2"
              style={{ backgroundColor: isAnnual ? '#0D3B25' : '#D6D3D1' }}
            >
              <div 
                className="absolute top-1 left-1 bg-white w-6 h-6 rounded-full transition-transform duration-300 shadow-sm"
                style={{ transform: isAnnual ? 'translateX(32px)' : 'translateX(0)' }}
              />
            </button>
            <span className={`text-sm font-medium flex items-center gap-2 ${isAnnual ? 'text-primary-dark' : 'text-stone-400'}`}>
              Annually <span className="bg-accent-gold/20 text-accent-gold-dark text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Save 16%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Main Plan Card */}
          <div 
            ref={(el) => { cardsRef.current[0] = el; }}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-stone-200 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
            
            <h3 className="font-serif text-2xl text-primary-dark mb-2">The Member</h3>
            <div className="mb-6">
              <span className="text-5xl font-light text-primary-dark tracking-tight">
                £{isAnnual ? '100' : '10'}
              </span>
              <span className="text-stone-500 font-medium">/{isAnnual ? 'year' : 'month'}</span>
            </div>
            
            <p className="text-stone-600 mb-8 pb-8 border-b border-stone-100">
              The standard tier giving you full access to the platform and automated draw entries.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map((feature, i) => (
                <li key={i} className="flex gap-3 text-stone-700">
                  <Check className="w-5 h-5 text-accent-gold shrink-0" />
                  <span className="leading-snug">{feature}</span>
                </li>
              ))}
            </ul>

            <Link href="/register" className="block w-full py-4 px-6 text-center bg-primary-dark text-white font-medium rounded-lg hover:bg-primary transition-colors hover:shadow-lg shadow-primary/20">
              Subscribe Now
            </Link>
          </div>

          {/* Additional Info / Alt Card */}
          <div 
            ref={(el) => { cardsRef.current[1] = el; }}
            className="flex flex-col justify-center p-8 md:p-12 bg-primary-dark text-stone-50 rounded-3xl relative overflow-hidden"
          >
            {/* Subtle texture / pattern */}
            <div className="absolute inset-0 opacity-[0.03] loading-bg" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'3\' cy=\'3\' r=\'3\'/%3E%3Ccircle cx=\'13\' cy=\'13\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")' }} />
            
            <h3 className="font-serif text-3xl text-accent-gold mb-6 relative z-10">The Prize Pool Breakdown</h3>
            <p className="text-stone-300 mb-8 text-lg font-light leading-relaxed relative z-10">
              Your subscription fuels the community jackpot. The more players, the higher the stakes.
            </p>

            <div className="space-y-6 relative z-10">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <span className="font-medium">5-Number Match</span>
                <span className="text-accent-gold font-serif text-xl">40% <span className="text-sm font-sans italic opacity-70 ml-1">(Rollover)</span></span>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <span className="font-medium">4-Number Match</span>
                <span className="text-accent-gold font-serif text-xl">35%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">3-Number Match</span>
                <span className="text-accent-gold font-serif text-xl">25%</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
