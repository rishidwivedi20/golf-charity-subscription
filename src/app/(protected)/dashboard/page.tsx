import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { PlanSelection } from '@/components/forms/PlanSelection';
import { checkDrawEligibility } from '@/lib/drawEngine';
import { Award, TrendingUp, AlertCircle, ShieldCheck } from 'lucide-react';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // 1. Check Subscription Status
  const { data: subscriptions } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .in('status', ['active', 'trialing'])
    .order('created_at', { ascending: false })
    .limit(1);

  const activeSubscription = subscriptions?.[0];

  // If no active subscription, force them to pick a plan.
  if (!activeSubscription) {
    return <PlanSelection />;
  }

  // 2. Fetch Draw Engine Eligibility
  const eligibility = await checkDrawEligibility(user.id);
  
  // Format dates
  const now = new Date();
  const monthName = now.toLocaleString('en-US', { month: 'long' });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
      
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <h1 className="text-3xl font-serif text-primary-dark mb-2">Member Dashboard</h1>
          <p className="text-stone-500 font-light">
            Welcome back. Here is your current standing for the {monthName} charity draw.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full border border-green-200 shadow-sm self-start">
          <ShieldCheck className="w-4 h-4" />
          <span className="text-sm font-semibold tracking-wide">Active Trust Member</span>
        </div>
      </header>

      {/* Draw Engine Status Board */}
      <div className={`rounded-3xl p-8 border ${eligibility.isEligible ? 'bg-primary-dark text-white border-primary-dark shadow-xl' : 'bg-white border-stone-200 shadow-sm'}`}>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          
          <div className="flex-1">
            <h2 className={`font-serif text-2xl mb-4 ${eligibility.isEligible ? 'text-accent-gold' : 'text-stone-900'}`}>
              {monthName} Draw Entry
            </h2>
            
            {eligibility.isEligible ? (
              <div className="space-y-4">
                <p className="text-stone-300 font-light">
                  Congratulations! You have recorded {eligibility.scoresLogged} scores this month and are <strong className="text-white font-semibold">officially entered</strong> into the randomized charity draw.
                </p>
                <div className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/20">
                  <Award className="w-6 h-6 text-accent-gold" />
                  <div>
                    <p className="text-xs text-stone-400 uppercase tracking-widest font-semibold mb-1">Your Draw Rating</p>
                    <p className="text-2xl font-mono">{eligibility.currentDrawAverage?.toFixed(1) || 'N/A'} <span className="text-sm text-stone-400 font-sans tracking-normal">(Avg. of best 5)</span></p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-stone-600 font-light text-lg">
                  You are currently <strong className="text-stone-900 font-semibold">not eligible</strong> for the monthly draw.
                </p>
                <div className="flex items-start gap-4 bg-stone-50 p-5 rounded-xl border border-stone-200">
                  <AlertCircle className="w-6 h-6 text-accent-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-stone-700 font-medium mb-1">Scores Required</p>
                    <p className="text-stone-500 text-sm">
                      You must log <strong className="text-primary-dark">{eligibility.scoresNeeded} more verifyable round{eligibility.scoresNeeded > 1 ? 's' : ''}</strong> before the end of {monthName} to activate your entry.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Progress Visualizer */}
          <div className="w-full md:w-64 bg-black/5 dark:bg-white/5 rounded-2xl p-6 flex flex-col items-center justify-center border border-black/10">
            <div className="relative w-32 h-32 flex items-center justify-center mb-4">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="8" className={eligibility.isEligible ? "text-white/20" : "text-stone-200"} />
                <circle 
                  cx="64" cy="64" r="56" fill="transparent" stroke="currentColor" strokeWidth="8" 
                  className={eligibility.isEligible ? "text-accent-gold transition-all duration-1000 ease-out" : "text-primary-dark transition-all duration-1000 ease-out"}
                  strokeDasharray="351.8" 
                  strokeDashoffset={351.8 - (351.8 * Math.min(eligibility.scoresLogged, 5) / 5)}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className={`text-3xl font-bold font-mono ${eligibility.isEligible ? 'text-white' : 'text-primary-dark'}`}>
                  {eligibility.scoresLogged}
                </span>
                <span className={`text-xs uppercase tracking-wider font-semibold ${eligibility.isEligible ? 'text-stone-400' : 'text-stone-400'}`}>
                  / 5
                </span>
              </div>
            </div>
            <p className={`text-sm text-center font-medium ${eligibility.isEligible ? 'text-accent-gold' : 'text-stone-600'}`}>
              Rounds Logged
            </p>
          </div>

        </div>
      </div>
      
    </div>
  );
}
