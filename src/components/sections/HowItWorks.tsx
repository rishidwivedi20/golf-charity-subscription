'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, TrendingUp, Trophy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    title: 'Select Your Cause',
    description: 'Join the platform and choose from our curated list of impactful charities. A minimum of 10% of your subscription goes directly to them.',
    icon: Target,
  },
  {
    title: 'Enter Your Scores',
    description: 'Play your game and enter your latest 5 Stableford scores. Your rolling 5 scores become your unique entry for the monthly draw.',
    icon: TrendingUp,
  },
  {
    title: 'Win The Monthly Draw',
    description: 'If your numbers match the algorithmic or random monthly draw, win up to 40% of the entire community prize pool.',
    icon: Trophy,
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      ).fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'back.out(1.2)' },
        '-=0.5'
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="how-it-works"
      ref={containerRef} 
      className="py-24 md:py-32 bg-stone-50 text-stone-900 relative z-10"
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="text-center mb-16 md:mb-24">
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
            The Mechanics
          </p>
          <h2 
            ref={headlineRef}
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-primary-dark"
          >
            How To Play & Give Back
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <div 
                key={index}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Step Number Background */}
                <div className="absolute top-0 right-0 md:right-auto md:left-1/2 md:-translate-x-1/2 -mt-10 md:-mt-16 text-[8rem] md:text-[12rem] font-serif text-stone-200/50 font-black leading-none z-0 selection:bg-transparent -rotate-6 group-hover:-rotate-12 transition-transform duration-500">
                  {index + 1}
                </div>
                
                {/* Card Content */}
                <div className="relative z-10 bg-white/80 backdrop-blur border border-stone-200 p-8 rounded-2xl shadow-sm group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300 w-full h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Icon strokeWidth={1.5} className="w-8 h-8" />
                  </div>
                  
                  <h3 className="font-serif text-2xl mb-4 text-primary-dark">
                    {step.title}
                  </h3>
                  
                  <p className="text-stone-600 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
