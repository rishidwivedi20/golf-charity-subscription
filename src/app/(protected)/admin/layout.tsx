import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { ShieldAlert } from 'lucide-react';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Route Guard: Deny access if not the primary administrator email
  if (user?.email !== process.env.ADMIN_EMAIL) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6 border-4 border-red-50">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl text-stone-900 mb-2">Restricted Area</h1>
        <p className="text-stone-500 mb-8 max-w-sm">
          You do not have the required clearance to access The Fairway Trust control panel.
        </p>
        <a href="/dashboard" className="px-6 py-3 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors font-medium">
          Return to Dashboard
        </a>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {children}
    </div>
  );
}
