import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2023-10-16' as any });
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature') as string;

    let event: Stripe.Event;
    
    // Only verify if webhook secret exists (it might be empty locally if user didn't set it)
    if (webhookSecret) {
      try {
        event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
      } catch (err: any) {
        return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
      }
    } else {
      // Fallback for local testing without CLI forwarding
      event = JSON.parse(body);
    }

    const eventType = event.type;

    if (eventType === 'checkout.session.completed') {
      // Handle setting user subscription active in Supabase
      console.log('Stripe: Subscription created successfully.');
      
      // TODO: 
      // 1. Get user ID from session metadata
      // 2. Update 'subscriptions' table in Supabase
    }

    if (eventType === 'customer.subscription.deleted') {
      // Handle subscription cancellation
      console.log('Mock: Subscription deleted.');
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Error handling Stripe webhook', error);
    return NextResponse.json({ error: 'Webhook handler failed.' }, { status: 500 });
  }
}
