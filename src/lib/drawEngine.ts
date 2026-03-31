import { createClient } from '@/lib/supabase/server';

export interface DrawEligibility {
  isEligible: boolean;
  scoresLogged: number;
  scoresNeeded: number;
  currentDrawAverage: number | null;
}

export async function checkDrawEligibility(userId: string): Promise<DrawEligibility> {
  const supabase = await createClient();

  // 1. Get the current month dates
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  
  // 2. Fetch scores from this month
  const { data: scores } = await supabase
    .from('scores')
    .select('total_score')
    .eq('user_id', userId)
    .gte('date_played', startOfMonth)
    .order('date_played', { ascending: false });

  const scoresLogged = scores?.length || 0;
  
  // 3. User needs at least 5 logs per month (or rolling window)
  const isEligible = scoresLogged >= 5;
  const scoresNeeded = Math.max(0, 5 - scoresLogged);

  // 4. Calculate Draw Average (Best 5 scores if they have more, or exactly 5)
  let currentDrawAverage: number | null = null;
  
  if (isEligible && scores) {
    // Sort ascending so lowest (best) scores are first
    const bestFive = scores.map(s => s.total_score).sort((a, b) => a - b).slice(0, 5);
    const sum = bestFive.reduce((acc, curr) => acc + curr, 0);
    currentDrawAverage = sum / 5;
  }

  return {
    isEligible,
    scoresLogged,
    scoresNeeded,
    currentDrawAverage
  };
}
