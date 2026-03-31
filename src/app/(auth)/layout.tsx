import Image from "next/image";
import Link from "next/link";
import { Target } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row font-sans">
      
      {/* Left side: Branding / Imaginary */}
      <div className="hidden md:flex flex-col flex-1 bg-primary-dark relative justify-between p-12 text-stone-50 overflow-hidden">
        <div className="absolute inset-0 opacity-20 z-0">
          <Image
            src="/images/hero.png"
            alt="Golf course at sunrise"
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
        <div className="absolute inset-0 bg-primary-dark/80 z-0 mix-blend-multiply" />
        
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 group tracking-wide">
            <span className="w-10 h-10 rounded-full bg-accent-gold-dark/20 text-accent-gold flex items-center justify-center group-hover:bg-accent-gold group-hover:text-primary-dark transition-colors duration-300">
              <Target className="w-5 h-5" />
            </span>
            <span className="font-serif text-xl">The Fairway Trust</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg mt-auto">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6 text-balance leading-tight">
            Play with <span className="text-accent-gold italic font-light">purpose.</span>
          </h2>
          <p className="font-light text-stone-300 text-lg leading-relaxed">
            Join the exclusive community where your golf scores drive the monthly draw, and your membership supports real charities locally and globally.
          </p>
        </div>
      </div>

      {/* Right side: Form Container */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-12 lg:px-24 w-full bg-stone-50 relative">
        <div className="absolute top-6 left-6 md:hidden z-10">
          <Link href="/" className="inline-flex items-center gap-2 group tracking-wide bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-stone-200">
            <Target className="w-4 h-4 text-primary" />
            <span className="font-serif text-sm text-primary-dark font-medium">The Fairway Trust</span>
          </Link>
        </div>
        
        <div className="w-full max-w-[420px] mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {children}
        </div>
      </div>
      
    </div>
  );
}
