-- ==========================================
-- PRESTIGE GOLFSHIRE / THE FAIRWAY TRUST
-- SUPABASE DATABASE SCHEMA
-- ==========================================

-- 1. PROFILES TABLE
-- Extended user data linked to the built-in Auth system
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  email TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile." ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Trigger to automatically create a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- 2. SUBSCRIPTIONS TABLE
-- Stores stripe state to determine if user can enter the draw
CREATE TABLE public.subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT UNIQUE,
  plan_tier TEXT CHECK (plan_tier IN ('monthly', 'annual')),
  status TEXT, -- 'active', 'canceled', 'past_due'
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for Subscriptions (Users can only view their own)
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own subscription." ON public.subscriptions FOR SELECT USING (auth.uid() = user_id);


-- 3. SCORES TABLE
-- Core gameplay logic: tracks the rounds played.
CREATE TABLE public.scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  course_name TEXT NOT NULL,
  total_score INTEGER NOT NULL CHECK (total_score > 0),
  date_played DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for Scores
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;
-- Users can read their own scores
CREATE POLICY "Users can view own scores." ON public.scores FOR SELECT USING (auth.uid() = user_id);
-- Users can insert their own scores
CREATE POLICY "Users can insert own scores." ON public.scores FOR INSERT WITH CHECK (auth.uid() = user_id);
-- Users can update/delete their own scores (or we can restrict this for integrity)
CREATE POLICY "Users can delete own scores." ON public.scores FOR DELETE USING (auth.uid() = user_id);
