'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function CharityImpact() {
  const sectionRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split layout reveal
      gsap.fromTo(
        elementsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-primary-dark text-stone-50 py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-8">
            <h2 
              ref={(el) => { elementsRef.current[0] = el; }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl max-w-xl text-balance"
            >
              Every Swing Has A <span className="text-accent-gold italic font-light">Purpose.</span>
            </h2>
            
            <p 
              ref={(el) => { elementsRef.current[1] = el; }}
              className="text-stone-300 text-lg md:text-xl font-light leading-relaxed max-w-lg"
            >
              We believe the game of golf is about more than personal bests. It&apos;s about community. That&apos;s why a minimum of <strong className="text-white font-medium">10% of every subscription</strong> goes directly to the charity of your choice, making an impact far beyond the fairway.
            </p>

            {/* Impact Stats */}
            <div 
              ref={(el) => { elementsRef.current[2] = el; }}
              className="grid grid-cols-2 gap-8 pt-8 border-t border-stone-700/50"
            >
              <div>
                <p className="text-4xl md:text-5xl font-serif text-accent-gold mb-2">£45k+</p>
                <p className="text-sm uppercase tracking-wider text-stone-400">Total Donated</p>
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-serif text-accent-gold mb-2">24</p>
                <p className="text-sm uppercase tracking-wider text-stone-400">Charities Supported</p>
              </div>
            </div>
          </div>

          {/* Image Container */}
          <div 
            ref={(el) => { elementsRef.current[3] = el; }}
            className="w-full lg:w-1/2 relative min-h-[500px] h-[60vh] lg:h-[700px] rounded-bl-[100px] overflow-hidden"
          >
            <div className="absolute inset-0 z-10 bg-primary-dark/10 mix-blend-multiply" />
            <Image
              src="/images/charity-impact.png"
              alt="Community impact"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
