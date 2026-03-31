import Link from 'next/link';
import { Target, Search, Filter } from 'lucide-react';
import Image from 'next/image';

const MOCK_CHARITIES = [
  {
    id: '1',
    name: 'Green Horizons Foundation',
    description: 'Providing sustainable farming education to rural communities worldwide.',
    category: 'Environment',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80',
    target: '£100,000',
    raised: '£45,200',
  },
  {
    id: '2',
    name: 'Youth Sports Initiative',
    description: 'Funding after-school sports programs for underprivileged children.',
    category: 'Youth & Education',
    imageUrl: 'https://images.unsplash.com/photo-1526367790939-015078122d25?w=800&q=80',
    target: '£50,000',
    raised: '£38,900',
  },
  {
    id: '3',
    name: 'Senior Care Alliance',
    description: 'Supporting mental health and socialization for elderly citizens.',
    category: 'Community Health',
    imageUrl: 'https://images.unsplash.com/photo-1533038590840-1cbea6e017fc?w=800&q=80',
    target: '£75,000',
    raised: '£12,400',
  },
  {
    id: '4',
    name: 'Clean Water Project',
    description: 'Building sustainable water wells in drought-affected regions.',
    category: 'Global Aid',
    imageUrl: 'https://images.unsplash.com/photo-1541819597148-91b490d1f1fb?w=800&q=80',
    target: '£150,000',
    raised: '£110,000',
  },
];

export default function CharitiesPage() {
  return (
    <div className="min-h-screen bg-stone-50 pb-24">
      {/* Directory Header */}
      <header className="bg-primary-dark pt-32 pb-24 text-stone-50 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1531685250784-7569952593d2?w=1600&q=80')] bg-cover bg-center" />
        <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10 text-center">
          <p className="text-accent-gold uppercase tracking-[0.2em] text-sm md:text-base font-semibold mb-4">
            The Directory
          </p>
          <h1 className="font-serif text-4xl md:text-6xl mb-6">Partner Charities</h1>
          <p className="max-w-2xl mx-auto text-stone-300 text-lg font-light leading-relaxed">
            Every subscription includes a minimum 10% pledge. Browse the verified organizations that your golf performance directly supports.
          </p>
        </div>
      </header>

      {/* Directory Content */}
      <main className="container mx-auto px-6 md:px-12 max-w-7xl -mt-10 relative z-20">
        
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-4 mb-12 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input 
              type="text" 
              placeholder="Search charities by name or cause..." 
              className="w-full pl-12 pr-4 py-3 rounded-lg border-none focus:ring-0 text-stone-700 bg-stone-50"
            />
          </div>
          <div className="w-px bg-stone-200 hidden md:block" />
          <div className="flex gap-4">
            <select className="px-4 py-3 rounded-lg bg-stone-50 border-none text-stone-700 focus:ring-0 md:min-w-[200px] font-medium appearance-none cursor-pointer">
              <option>All Categories</option>
              <option>Environment</option>
              <option>Youth & Education</option>
              <option>Community Health</option>
              <option>Global Aid</option>
            </select>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Charity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_CHARITIES.map((charity) => (
            <Link 
              key={charity.id} 
              href={`/charities/${charity.id}`}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-stone-100 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image 
                  src={charity.imageUrl} 
                  alt={charity.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-dark shadow-sm">
                  {charity.category}
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-serif text-2xl text-stone-900 mb-3">{charity.name}</h3>
                <p className="text-stone-500 text-sm leading-relaxed font-light mb-6 flex-1">
                  {charity.description}
                </p>
                
                {/* Progress Bar */}
                <div className="mt-auto">
                  <div className="flex justify-between text-xs font-medium mb-2">
                    <span className="text-primary-dark">{charity.raised} raised</span>
                    <span className="text-stone-400">of {charity.target}</span>
                  </div>
                  <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent-gold" 
                      style={{ width: `${(parseInt(charity.raised.replace(/\D/g,'')) / parseInt(charity.target.replace(/\D/g,''))) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </main>
    </div>
  );
}
