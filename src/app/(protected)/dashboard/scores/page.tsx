import { createClient } from '@/lib/supabase/server';
import { ScoreEntryForm } from '@/components/forms/ScoreEntryForm';
import { redirect } from 'next/navigation';
import { FileText, CalendarDays, Hash } from 'lucide-react';

export default async function ScoresDashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Fetch the latest scores for this user, ordered by date played
  const { data: scores, error } = await supabase
    .from('scores')
    .select('id, course_name, total_score, date_played')
    .eq('user_id', user.id)
    .order('date_played', { ascending: false });

  if (error) {
    console.error('Error fetching scores:', error.message);
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
      
      <header>
        <h1 className="text-3xl font-serif text-primary-dark mb-2">My Scorecard</h1>
        <p className="text-stone-500 font-light">
          Track your progress over time. Remember, maintaining at least 5 logs per month enters you into the verified charity draw.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-5">
          <ScoreEntryForm />
        </div>

        {/* Right Column: Score History List */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 shadow-sm border border-stone-200/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-xl border-b-2 border-accent-gold pb-1 inline-block">Recent Rounds</h3>
            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider bg-stone-100 px-3 py-1 rounded-full">
              {scores?.length || 0} Total Logs
            </span>
          </div>

          {!scores || scores.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-stone-200 rounded-xl bg-stone-50/50">
              <FileText className="w-8 h-8 text-stone-300 mb-3" />
              <p className="text-stone-500 font-medium text-sm">No scores recorded yet.</p>
              <p className="text-stone-400 text-xs mt-1">Submit your first round using the form to start tracking your performance.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {scores.map((score) => (
                <div key={score.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-stone-100 bg-stone-50 hover:bg-stone-100 hover:border-stone-200 transition-colors group">
                  <div className="mb-2 sm:mb-0">
                    <p className="font-semibold text-primary-dark group-hover:text-primary transition-colors">{score.course_name}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-stone-500">
                      <CalendarDays className="w-3 h-3" />
                      {new Date(score.date_played).toLocaleDateString('en-GB', {
                        day: 'numeric', month: 'short', year: 'numeric'
                      })}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 bg-white px-4 py-2 rounded-lg border border-stone-200 shadow-sm">
                    <Hash className="w-3 h-3 text-accent-gold" />
                    <span className="font-mono font-bold text-lg text-stone-800 leading-none">
                      {score.total_score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
