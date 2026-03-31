'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function submitScore(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Unauthorized. Please log in.' };
  }

  const courseName = formData.get('courseName') as string;
  const datePlayed = formData.get('datePlayed') as string;
  const totalScore = parseInt(formData.get('totalScore') as string, 10);

  if (!courseName || !datePlayed || !totalScore || isNaN(totalScore)) {
    return { error: 'Invalid formulation data.' };
  }

  const { error } = await supabase
    .from('scores')
    .insert({
      user_id: user.id,
      course_name: courseName,
      date_played: datePlayed,
      total_score: totalScore,
    });

  if (error) {
    console.error('Score Insert Error:', error);
    return { error: 'Failed to record your score. Please try again.' };
  }

  revalidatePath('/dashboard/scores');
  // Additionally revalidate dashboard root to update draw logic probability display later
  revalidatePath('/dashboard');

  return { success: true };
}
