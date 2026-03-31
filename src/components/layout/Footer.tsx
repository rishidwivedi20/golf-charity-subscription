import Link from 'next/link';
import { Target } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0a1f14] text-stone-400 py-16 border-t border-stone-800">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl text-stone-50 mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-accent-gold-dark/20 text-accent-gold flex items-center justify-center">
                <Target className="w-4 h-4" />
              </span>
              The Fairway Trust
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-stone-400 font-light mb-8">
              A premium subscription platform turning your golf scores into charity contributions and community payouts. Play with purpose, give back, and win together.
            </p>
            <div className="flex gap-4 border-t border-stone-800 pt-8 inline-block max-w-[200px]">
              <span className="text-xs uppercase tracking-widest text-stone-500 font-medium whitespace-nowrap">Follow Us</span>
              {/* Social icons placeholder */}
            </div>
          </div>
          
          <div>
            <h4 className="text-stone-50 font-serif text-lg mb-6">Platform</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#how-it-works" className="hover:text-accent-gold transition-colors">How It Works</Link></li>
              <li><Link href="/charities" className="hover:text-accent-gold transition-colors">Charity Directory</Link></li>
              <li><Link href="/pricing" className="hover:text-accent-gold transition-colors">Pricing & Plans</Link></li>
              <li><Link href="/login" className="hover:text-accent-gold transition-colors">Sign In</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-stone-50 font-serif text-lg mb-6">Legal</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-accent-gold transition-colors">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-accent-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-accent-gold transition-colors">Draw Mathematics</Link></li>
              <li><Link href="#" className="hover:text-accent-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-stone-800 pt-8 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} The Fairway Trust. All rights reserved.</p>
          <p className="mt-4 md:mt-0 flex items-center gap-2">Built by <span className="font-medium text-stone-300">Digital Heroes</span> / <span className="italic text-stone-500">Sample Application</span></p>
        </div>
      </div>
    </footer>
  );
}
