'use client';

import { useTransition, useRef, useState } from 'react';
import { Target, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { submitScore } from '@/app/(protected)/dashboard/scores/actions';

export function ScoreEntryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAction = async (formData: FormData) => {
    setStatus('idle');
    setErrorMessage('');

    startTransition(async () => {
      const response = await submitScore(formData);
      
      if (response?.error) {
        setStatus('error');
        setErrorMessage(response.error);
      } else if (response?.success) {
        setStatus('success');
        formRef.current?.reset();
        
        // Return to idle after a few seconds
        setTimeout(() => setStatus('idle'), 3000);
      }
    });
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200/50">
      <div className="mb-6">
        <h3 className="font-serif text-2xl text-primary-dark mb-2 flex items-center gap-3">
          <Target className="w-5 h-5 text-accent-gold" />
          Log a New Round
        </h3>
        <p className="text-stone-500 font-light text-sm">
          Submit your latest verified score. You need 5 scores in a calendar month to be eligible for the charity draw.
        </p>
      </div>

      <form ref={formRef} action={handleAction} className="space-y-5">
        
        {/* Course Name */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-stone-500" htmlFor="courseName">
            Course Played
          </label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              id="courseName"
              name="courseName"
              type="text"
              required
              className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-gold/50 focus:border-accent-gold transition-all text-stone-700 font-medium"
              placeholder="e.g. St Andrews Links (Old Course)"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {/* Date Played */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500" htmlFor="datePlayed">
              Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                id="datePlayed"
                name="datePlayed"
                type="date"
                required
                className="w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-gold/50 focus:border-accent-gold transition-all text-stone-700 font-medium"
                max={new Date().toISOString().split('T')[0]} // Cannot log future dates
              />
            </div>
          </div>

          {/* Total Score */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-500" htmlFor="totalScore">
              Gross Score
            </label>
            <input
              id="totalScore"
              name="totalScore"
              type="number"
              required
              min="50"
              max="150" // Arbitrary sane validation
              className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-gold/50 focus:border-accent-gold transition-all text-stone-700 font-medium text-center"
              placeholder="e.g. 72"
            />
          </div>
        </div>

        {/* Status Indicators */}
        {status === 'error' && (
          <div className="text-sm font-medium text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          disabled={isPending || status === 'success'}
          className={`w-full py-4 px-6 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
            status === 'success' 
              ? 'bg-green-600 text-white shadow-green-600/20' 
              : 'bg-primary-dark text-white hover:bg-primary shadow-primary/20 hover:shadow-lg'
          } disabled:opacity-70 disabled:cursor-not-allowed mt-2`}
        >
          {isPending ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : status === 'success' ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Score Logged Successfully
            </>
          ) : (
            'Submit Round Score'
          )}
        </button>
      </form>
    </div>
  );
}
