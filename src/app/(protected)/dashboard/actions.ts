'use server';

import Stripe from 'stripe';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: '2023-10-16' as any,
});

export async function createCheckoutSession(plan: 'monthly' | 'annual') {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('You must be logged in to subscribe.');
  }

  // Define hardcoded price IDs or use unit_amount for simplicity here.
  // In a real application, fetch exactly the Price ID you generated in your Stripe Dashboard.
  const priceData = plan === 'monthly' ? {
    currency: 'gbp',
    unit_amount: 1000, // £10.00
    recurring: { interval: 'month' as const },
    product_data: {
      name: 'Monthly Member - The Fairway Trust',
      description: '10% Charity Contribution, Unlimited logs, 1x Draw Entry',
    },
  } : {
    currency: 'gbp',
    unit_amount: 10000, // £100.00
    recurring: { interval: 'year' as const },
    product_data: {
      name: 'The Trust Tier (Annual)',
      description: 'All monthly features, Hand-cap integration, Event access.',
    },
  };

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: user.email,
      client_reference_id: user.id, // Very important to trace back to Supabase user
      line_items: [
        {
          price_data: priceData,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_SUPABASE_URL ? 'http://localhost:3000' : 'https://your-domain.com'}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_SUPABASE_URL ? 'http://localhost:3000' : 'https://your-domain.com'}/dashboard?canceled=true`,
    });

    if (session.url) {
      redirect(session.url);
    } else {
      throw new Error('Failed to create stripe session url');
    }
  } catch (error) {
    console.error('Stripe error:', error);
    throw error;
  }
}
