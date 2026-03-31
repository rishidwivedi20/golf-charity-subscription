'use client';

import { useTransition, useState } from 'react';
import Link from 'next/link';
import { login } from '../actions';

export default function LoginPage() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const onSubmit = (formData: FormData) => {
    setErrorMsg(null);
    startTransition(async () => {
      const response = await login(formData);
      if (response?.error) {
        setErrorMsg(response.error);
      }
    });
  };

  return (
    <div className="w-full">
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-serif text-3xl text-primary-dark mb-3">Welcome Back</h1>
        <p className="text-stone-500 font-light text-sm">
          Log in to enter your latest scores and check the monthly draw.
        </p>
      </div>

      <form action={onSubmit} className="space-y-6">
        {errorMsg && (
          <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg">
            {errorMsg}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-stone-700" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
            placeholder="golfer@example.com"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-stone-700" htmlFor="password">
              Password
            </label>
            <Link href="#" className="text-xs text-primary hover:text-primary-light font-medium transition-colors">
              Forgot password?
            </Link>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 px-6 bg-primary-dark text-white font-medium rounded-lg hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center shadow-lg shadow-primary-dark/20"
        >
          {isPending ? (
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      <div className="mt-10 text-center text-sm text-stone-500">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-primary-dark font-semibold hover:text-accent-gold transition-colors">
          Create Membership
        </Link>
      </div>
    </div>
  );
}
