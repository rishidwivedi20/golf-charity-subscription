import Link from 'next/link';
import Image from 'next/image';
import { Target, ArrowLeft, Heart } from 'lucide-react';

const MOCK_CHARITIES = [
  {
    id: '1',
    name: 'Green Horizons Foundation',
    longDescription: 'Green Horizons Foundation works directly with rural communities worldwide to instill sustainable farming practices. Through our comprehensive education programs, we empower farmers to restore degraded land, increase crop yields, and build reliance against climate change. Every contribution helps us provide essential tools, seeds, and training modules to those who need them most.',
    category: 'Environment',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1600&q=80',
    target: '£100,000',
    raised: '£45,200',
    events: ['Annual Tree Planting Gala - May 15', 'Sustainable Agriculture Workshop - July 22']
  },
  {
    id: '2',
    name: 'Youth Sports Initiative',
    longDescription: 'We believe every child deserves the opportunity to play. Youth Sports Initiative provides funding for after-school sports programs, equipment, and coaching in underprivileged areas. By keeping kids engaged in teamwork and physical activity, we foster leadership skills and healthier communities.',
    category: 'Youth & Education',
    imageUrl: 'https://images.unsplash.com/photo-1526367790939-015078122d25?w=1600&q=80',
    target: '£50,000',
    raised: '£38,900',
    events: ['Summer Soccer Tournament - June 10', 'Golf Charity Scramble - August 5']
  },
  {
    id: '3',
    name: 'Senior Care Alliance',
    longDescription: 'Senior Care Alliance is dedicated to combating isolation and promoting mental well-being among elderly citizens. We organize community social events, provide transportation to medical appointments, and run intergenerational connection programs. Your support helps bring joy and companionship to seniors in our community.',
    category: 'Community Health',
    imageUrl: 'https://images.unsplash.com/photo-1533038590840-1cbea6e017fc?w=1600&q=80',
    target: '£75,000',
    raised: '£12,400',
    events: ['Spring Gala - April 20', 'Memory Walk - September 12']
  },
  {
    id: '4',
    name: 'Clean Water Project',
    longDescription: 'Access to clean water is a fundamental human right. The Clean Water Project focuses on building sustainable, community-owned water wells and sanitation facilities in drought-affected and remote regions across the globe. Our engineering teams work hand-in-hand with local leaders to ensure long-term maintenance and education.',
    category: 'Global Aid',
    imageUrl: 'https://images.unsplash.com/photo-1541819597148-91b490d1f1fb?w=1600&q=80',
    target: '£150,000',
    raised: '£110,000',
    events: ['World Water Day Summit - March 22']
  },
];

// In Next.js App Router, page components can be async and receive params
export default async function CharityProfilePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  
  // Mock fetching charity by ID
  const charity = MOCK_CHARITIES.find((c) => c.id === id);

  if (!charity) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-stone-50">
        <h1 className="font-serif text-3xl mb-4 text-primary-dark">Charity Not Found</h1>
        <Link href="/charities" className="text-accent-gold underline hover:text-primary">
          Return to Directory
        </Link>
      </div>
    );
  }

  // Calculate percentage
  const raisedNum = parseInt(charity.raised.replace(/\D/g, ''));
  const targetNum = parseInt(charity.target.replace(/\D/g, ''));
  const percent = Math.min(100, Math.round((raisedNum / targetNum) * 100));

  return (
    <div className="bg-stone-50 pb-24">
      
      {/* Hero Banner for Charity */}
      <div className="relative h-[50vh] min-h-[400px] w-full bg-primary-dark overflow-hidden">
        <div className="absolute inset-0 z-0 mix-blend-overlay opacity-60">
          <Image
            src={charity.imageUrl}
            alt={charity.name}
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-black/40 z-10" />
        
        <div className="relative z-20 container mx-auto px-6 max-w-5xl h-full flex flex-col justify-between pt-8 pb-12">
          <Link href="/charities" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </Link>
          
          <div className="mt-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur border border-white/30 text-white text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
              {charity.category}
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl text-stone-900 drop-shadow-sm mb-2 text-balance leading-tight">
              {charity.name}
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="container mx-auto px-6 max-w-5xl relative z-30 pt-8 -mt-16 md:-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Description & Events */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* About Card */}
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-200">
              <h2 className="font-serif text-3xl text-primary-dark mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-accent-gold" />
                The Mission
              </h2>
              <div className="prose prose-stone max-w-none text-stone-600 font-light leading-relaxed text-lg">
                <p>{charity.longDescription}</p>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-stone-100 rounded-3xl p-8 shadow-sm">
              <h3 className="font-serif text-2xl text-stone-800 mb-6">Upcoming Events</h3>
              {charity.events.length > 0 ? (
                <ul className="space-y-4">
                  {charity.events.map((event, i) => (
                    <li key={i} className="flex gap-4 items-center bg-white p-4 rounded-xl shadow-sm border border-stone-200/50">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary-dark font-serif font-bold shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <span className="font-medium text-stone-700">{event}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-stone-500 font-light">No upcoming events listed.</p>
              )}
            </div>
            
          </div>

          {/* Right Column: Donation Tracker & Actions */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Support Widget */}
            <div className="bg-primary-dark text-stone-50 rounded-3xl p-8 shadow-xl sticky top-8 border border-primary">
              <h3 className="text-accent-gold uppercase tracking-wider text-xs font-bold mb-6">Campaign Status</h3>
              
              <div className="mb-8">
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-4xl font-serif text-white">{charity.raised}</span>
                  <span className="text-stone-400 pb-1 text-sm">of {charity.target}</span>
                </div>
                
                <div className="w-full h-3 bg-stone-800 rounded-full overflow-hidden mt-4">
                  <div 
                    className="h-full bg-gradient-to-r from-accent-gold-dark to-accent-gold transition-all duration-1000 ease-out" 
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="text-right text-xs mt-2 text-stone-400 font-medium">{percent}% Funded</p>
              </div>

              <div className="space-y-4">
                <Link 
                  href="/register" 
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-accent-gold text-primary-dark font-medium rounded-lg hover:bg-[#b09156] transition-colors shadow-lg"
                >
                  <Heart className="w-4 h-4" />
                  Select as My Cause
                </Link>
                <button className="w-full py-4 px-6 bg-transparent border border-stone-600 text-stone-300 font-medium rounded-lg hover:bg-stone-800 hover:text-white transition-colors">
                  Donate Independently
                </button>
              </div>
              
              <p className="text-xs text-stone-500 text-center mt-6">
                By subscribing, a minimum of 10% automatically goes to {charity.name}.
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
