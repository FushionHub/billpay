import React from 'react';
import Link from 'next/link';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-4 md:px-10 lg:px-40 py-3 sticky top-0 z-50 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-4">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <Link href="/dashboard" className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">PayFlex</Link>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-8">
            <nav className="flex items-center gap-9">
              <Link href="/dashboard" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
              <Link href="/send" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Payments</Link>
              <Link href="/dashboard" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Cards</Link>
              <Link href="/dashboard" className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors">Activity</Link>
            </nav>
            <div className="flex gap-2">
              <button className="flex size-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors">
                <span className="material-symbols-outlined text-[20px]">notifications</span>
              </button>
              <Link href="/profile" className="flex size-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors">
                <span className="material-symbols-outlined text-[20px]">account_circle</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex flex-1 flex-col lg:flex-row px-4 md:px-10 lg:px-40 py-8 gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:flex flex-col w-64 gap-6">
            <div className="flex items-center gap-3 p-2">
              <div className="bg-primary/10 text-primary rounded-full p-2">
                <span className="material-symbols-outlined">verified_user</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-slate-900 dark:text-white text-base font-semibold leading-none">PayFlex</h1>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-normal">Professional Plan</p>
              </div>
            </div>
            <nav className="flex flex-col gap-1">
              <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined">home</span>
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link href="/send" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined">swap_horiz</span>
                <span className="text-sm font-semibold">Payments</span>
              </Link>
              <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined">credit_card</span>
                <span className="text-sm font-medium">Cards</span>
              </Link>
              <Link href="/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined">settings</span>
                <span className="text-sm font-medium">Settings</span>
              </Link>
            </nav>
          </aside>

          {/* Child Page Content */}
          <div className="flex-1 max-w-3xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
