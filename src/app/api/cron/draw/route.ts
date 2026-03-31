import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { checkDrawEligibility } from '@/lib/drawEngine';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// This handles the GET requests to run the draw logic (CRON triggered)
export async function GET(request: Request) {
  // Authorization guard - Only allow authorized cron runner 
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json(
      { error: 'Unauthorized CRON execution attempt.' },
      { status: 401 }
    );
  }

  const supabase = await createClient();

  try {
    // 1. Fetch only ACTIVE subscribed users
    const { data: activeSubs, error: subError } = await supabase
      .from('subscriptions')
      .select('user_id')
      .in('status', ['active', 'trialing']);

    if (subError || !activeSubs) {
      throw new Error('Failed to fetch active subscriptions');
    }

    const eligibleUsers: Array<{ userId: string; score: number }> = [];

    // 2. Filter for users who met the >= 5 score criteria and get their avg
    for (const sub of activeSubs) {
      const eligibility = await checkDrawEligibility(sub.user_id);
      if (eligibility.isEligible && eligibility.currentDrawAverage) {
        eligibleUsers.push({
          userId: sub.user_id,
          score: eligibility.currentDrawAverage,
        });
      }
    }

    // 3. Simple Draw Mechanic: 
    if (eligibleUsers.length === 0) {
      return NextResponse.json({ message: 'No eligible users found this month.' });
    }

    const winnerIndex = Math.floor(Math.random() * eligibleUsers.length);
    const winner = eligibleUsers[winnerIndex];

    // --- PHASE 3: EMAIL NOTIFICATION SYSTEM ---
    
    // Fetch the winner's robust profile data including email
    const { data: winnerProfile } = await supabase
      .from('profiles')
      .select('email, full_name')
      .eq('id', winner.userId)
      .single();

    if (winnerProfile?.email) {
      await resend.emails.send({
        from: 'The Fairway Trust <onboarding@resend.dev>', // Resend's free testing domain
        to: winnerProfile.email,
        subject: "Congratulations! You've won the Monthly Draw!",
        html: `<h2>Hello ${winnerProfile.full_name || 'Golfer'}!</h2>
               <p>Your verified score average of <strong>${winner.score}</strong> helped you secure the bag.</p>
               <p>Thank you for your active subscription and charity contributions!</p>`
      });
    }
    
    return NextResponse.json({
      message: 'Monthly draw executed successfully. MOCK EMAIL SENT.',
      winnerId: winner.userId,
      winningScore: winner.score,
      totalParticipants: eligibleUsers.length
    });

  } catch (error: any) {
    console.error('Draw Execution Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
