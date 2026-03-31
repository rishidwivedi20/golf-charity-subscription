import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { CharityImpact } from '@/components/sections/CharityImpact';
import { Pricing } from '@/components/sections/Pricing';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      <Hero />
      <HowItWorks />
      <CharityImpact />
      <Pricing />
    </div>
  );
}
