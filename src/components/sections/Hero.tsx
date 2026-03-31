'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    // Initial reveal animation on load
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Fade image in and slightly scale down
      tl.fromTo(
        bgImageRef.current,
        { opacity: 0, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 2 }
      )
        // Reveal text from bottom with stagger
        .fromTo(
          [headlineRef.current, sublineRef.current],
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.2, stagger: 0.2 },
          '-=1.2'
        )
        // Fade in CTAs
        .fromTo(
          ctaRefs.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15 },
          '-=0.8'
        );
    }, containerRef);
    
    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative h-[95vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden bg-primary-dark"
    >
      {/* Background Image with Parallax wrapper */}
      <div 
        ref={bgImageRef} 
        className="absolute inset-0 z-0 origin-center"
      >
        <Image
          src="/images/hero.png"
          alt="Luxury Golf Course at Sunrise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark overlay gradient to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/40 to-black/20" />
      </div>

      {/* Content Container */}
      <div 
        ref={contentRef}
        className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-24"
      >
        <p 
          className="text-accent-gold uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-6"
        >
          The Fairway Trust
        </p>

        <h1 
          ref={headlineRef}
          className="font-serif text-white text-5xl md:text-7xl lg:text-8xl leading-none text-balance mb-8 drop-shadow-lg max-w-5xl"
        >
          Your Score Changes The Game.<br />
          <span className="italic text-stone-300 font-light">Your Play Changes Lives.</span>
        </h1>

        <p 
          ref={sublineRef}
          className="text-stone-200 text-lg md:text-xl font-light mb-12 max-w-2xl text-balance drop-shadow-md"
        >
          Join the exclusive monthly subscription where your latest Stableford drives the prize draw—and gives back to charities that matter.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <Link 
            href="/pricing"
            ref={(el) => {
              ctaRefs.current[0] = el;
            }}
            className="group relative inline-flex items-center justify-center px-8 py-4 bg-accent-gold text-primary-dark font-medium tracking-wide transition-all hover:bg-white hover:text-primary-dark overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Subscribe & Play
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </Link>
          
          <Link 
            href="#how-it-works"
            ref={(el) => {
              ctaRefs.current[1] = el;
            }}
            className="group relative inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-medium tracking-wide backdrop-blur-sm transition-all hover:bg-white/10"
          >
            Discover the Draw
          </Link>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-pulse opacity-70">
        <span className="text-white text-xs uppercase tracking-widest mb-2 font-light">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
