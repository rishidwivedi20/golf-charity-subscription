'use client';

import { useTransition, useState } from 'react';
import Link from 'next/link';
import { register } from '../actions';

export default function RegisterPage() {
  const [isPending, startTransition] = useTransition();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const onSubmit = (formData: FormData) => {
    setErrorMsg(null);
    startTransition(async () => {
      const response = await register(formData);
      if (response?.error) {
        setErrorMsg(response.error);
      }
    });
  };

  return (
    <div className="w-full">
      <div className="mb-10 text-center md:text-left">
        <h1 className="font-serif text-3xl text-primary-dark mb-3">Join The Trust</h1>
        <p className="text-stone-500 font-light text-sm">
          Create your account to track scores, support charities, and enter the community draw.
        </p>
      </div>

      <form action={onSubmit} className="space-y-6">
        {errorMsg && (
          <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg">
            {errorMsg}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-sm font-medium text-stone-700" htmlFor="name">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
            placeholder="Tiger Woods"
          />
        </div>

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
          <label className="text-sm font-medium text-stone-700" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:border-transparent transition-all bg-white/50 backdrop-blur-sm"
            placeholder="••••••••"
          />
          <p className="text-xs text-stone-400 mt-1">Must be at least 8 characters long.</p>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full py-4 px-6 bg-accent-gold text-primary-dark font-medium rounded-lg hover:bg-[#b09156] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center shadow-lg shadow-accent-gold/20"
        >
          {isPending ? (
            <span className="w-5 h-5 border-2 border-primary-dark/30 border-t-primary-dark rounded-full animate-spin" />
          ) : (
            'Continue to Charities'
          )}
        </button>
      </form>

      <div className="mt-10 text-center text-sm text-stone-500">
        Already a member?{' '}
        <Link href="/login" className="text-primary-dark font-semibold hover:text-accent-gold transition-colors">
          Sign In
        </Link>
      </div>
    </div>
  );
}
