import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Target, LogOut, FileText, Settings, User } from 'lucide-react';
import { logout } from '../(auth)/actions';

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  // If no user session, redirect to login
  if (error || !user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-primary-dark text-stone-300 flex-shrink-0 md:min-h-screen p-6 border-r border-stone-800 flex flex-col">
        <Link href="/" className="inline-flex items-center gap-3 group tracking-wide mb-12">
          <span className="w-8 h-8 rounded-full bg-accent-gold-dark/20 text-accent-gold flex items-center justify-center">
            <Target className="w-4 h-4" />
          </span>
          <span className="font-serif text-lg text-white">The Fairway Trust</span>
        </Link>

        <nav className="space-y-2 flex-1">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-white/10 text-white rounded-lg font-medium transition-colors">
            <User className="w-4 h-4" />
            My Dashboard
          </Link>
          <Link href="/dashboard/scores" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
            <FileText className="w-4 h-4" />
            Score History
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
            <Settings className="w-4 h-4" />
            Account Settings
          </Link>
        </nav>

        <div className="mt-8 border-t border-stone-800 pt-8">
          <div className="mb-4 text-sm truncate px-2">
            <p className="text-stone-500 text-xs uppercase tracking-wider mb-1">Signed in as</p>
            <p className="text-white font-medium truncate">{user.email}</p>
          </div>
          
          <form action={logout}>
            <button type="submit" className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 text-stone-400 hover:text-red-400 rounded-lg transition-colors text-sm font-medium">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto w-full">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
