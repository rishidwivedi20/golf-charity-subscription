import { createClient } from '@/lib/supabase/server';
import { ShieldCheck, Users, Activity, Trophy } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  // 1. Fetch aggregate metrics
  const { count: totalUsers } = await supabase
    .from('profiles')
    .select('*', { count: 'exact', head: true });

  const { count: activeSubs } = await supabase
    .from('subscriptions')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active');

  const { count: totalScores } = await supabase
    .from('scores')
    .select('*', { count: 'exact', head: true });

  // Ideally, you'd store previous winners in a 'draw_history' table
  // For this MVP layout, we'll keep the UI ready for it.

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-screen">
      
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-stone-200 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-serif text-stone-900 mb-2 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-red-600" />
            Admin Operations
          </h1>
          <p className="text-stone-500 font-light">
            Platform governance, financial clearing, and monthly winner verification.
          </p>
        </div>
        <Link 
          href="/dashboard"
          className="px-4 py-2 bg-stone-100 text-stone-700 hover:bg-stone-200 rounded-lg text-sm font-medium transition-colors self-start"
        >
          Return to Member View
        </Link>
      </header>

      {/* Aggregate Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-500 mb-1">Total Profiles</p>
            <p className="text-2xl font-bold font-mono text-stone-900">{totalUsers || 0}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-500 mb-1">Active Subscribers</p>
            <p className="text-2xl font-bold font-mono text-stone-900">{activeSubs || 0}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-stone-500 mb-1">Total Logs Submitted</p>
            <p className="text-2xl font-bold font-mono text-stone-900">{totalScores || 0}</p>
          </div>
        </div>
      </div>

      {/* Draw Engine Management */}
      <div className="bg-stone-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-accent-gold opacity-10 rounded-full blur-3xl"></div>
        
        <h2 className="font-serif text-2xl text-accent-gold mb-2">The Draw Engine Control</h2>
        <p className="text-stone-400 mb-8 max-w-2xl font-light">
          Triggering the engine automatically filters out ineligible users, calculates the winning handicap pool, selects a user, and fires the email dispatcher in the backend. 
          Usually, this is handled via a secure Chron Job at `GET /api/cron/draw`.
        </p>

        <div className="flex gap-4">
          <button disabled className="px-6 py-3 bg-accent-gold text-stone-900 rounded-lg font-bold hover:bg-[#b09156] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Force Monthly Draw
          </button>
          <button disabled className="px-6 py-3 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-white/20">
            Verify Last Winner
          </button>
        </div>
        <p className="text-xs text-stone-500 mt-4 italic">* Manual triggers disabled in production interface. Must use programmatic CRON pipeline with Bearer secrets.</p>
      </div>

    </div>
  );
}
