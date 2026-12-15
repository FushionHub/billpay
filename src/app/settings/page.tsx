import React from 'react';
import Link from 'next/link';

export default function SettingsPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden transition-colors duration-200">
      <div className="flex h-full grow flex-col">
        {/* Navigation & Layout Container */}
        <div className="mx-auto w-full max-w-[1200px] flex flex-1">
          {/* Sidebar */}
          <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 dark:border-slate-800 p-6 gap-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary text-white p-2 rounded-lg">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight">PayFlex</h2>
            </div>
            <div className="flex flex-col gap-4">
              <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-primary/10 rounded-lg group transition-colors">
                <span className="material-symbols-outlined text-slate-500 group-hover:text-primary">home</span>
                <span className="text-sm font-medium">Home</span>
              </Link>
              <Link href="/send" className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-primary/10 rounded-lg group transition-colors">
                <span className="material-symbols-outlined text-slate-500 group-hover:text-primary">credit_card</span>
                <span className="text-sm font-medium">Payments</span>
              </Link>
              <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-primary/10 rounded-lg group transition-colors">
                <span className="material-symbols-outlined text-slate-500 group-hover:text-primary">account_balance_wallet</span>
                <span className="text-sm font-medium">Cards</span>
              </Link>
              <div className="flex items-center gap-3 px-3 py-2 bg-primary/10 rounded-lg border-l-4 border-primary">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
                <span className="text-sm font-semibold text-primary">Settings</span>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-200 dark:border-slate-800">
              <Link href="/profile" className="flex items-center gap-3 group">
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa_FNWXrGDmTV3cDO7b63kOu_80C6cEjEGmQmb_8QeU6pHncj61bqDcuPP7g3dsr1ZfX3-v-nmOPSczR2OkCIgFTNbUuXU0iLJw-ge04_-R0IJ_ojpj0mRIJ-w8G0n4e8aev7XXlVJnVGvdD4i6Or0bNorq5oHC-7hgK45JJVtYnY9635LWEZEE8WqohbYxSEI5CEocES6dT3LgUzfL8f1Af2yZ2bH2OrBpf0iosJet8wLyPqt9F55QjYsDQKWEUFiFt6IfQ_jYngb" alt="Avatar" />
                </div>
                <div className="flex flex-col group-hover:text-primary transition-colors">
                  <p className="text-sm font-bold truncate">Alex Morgan</p>
                  <p className="text-xs text-slate-500">Premium Account</p>
                </div>
              </Link>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col min-w-0">
            {/* Top Bar */}
            <header className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">Settings</h1>
              </div>
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">notifications</span>
                </button>
                <button className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">search</span>
                </button>
              </div>
            </header>

            {/* Scrollable Settings Sections */}
            <div className="flex-1 p-6 space-y-8 max-w-4xl">
              {/* Account Preferences */}
              <section>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">General Preferences</h3>
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">language</span>
                      </div>
                      <div>
                        <p className="font-medium">Language & Region</p>
                        <p className="text-xs text-slate-500">English (US), USD ($)</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                  </div>

                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                        <span className="material-symbols-outlined">dark_mode</span>
                      </div>
                      <div>
                        <p className="font-medium">Dark Mode</p>
                        <p className="text-xs text-slate-500">Switch between light and dark themes</p>
                      </div>
                    </div>
                    <label className="relative flex h-[28px] w-[50px] cursor-pointer items-center rounded-full border-none bg-primary p-1">
                      <input defaultChecked className="hidden peer" type="checkbox" />
                      <div className="h-5 w-5 rounded-full bg-white shadow-md transform transition-transform translate-x-full peer-checked:translate-x-full"></div>
                    </label>
                  </div>
                </div>
              </section>

              {/* Notifications Settings */}
              <section>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Notifications</h3>
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-orange-50 dark:bg-orange-900/30 flex items-center justify-center text-orange-600">
                        <span className="material-symbols-outlined">notifications_active</span>
                      </div>
                      <p className="font-medium">Push Notifications</p>
                    </div>
                    <label className="relative flex h-[28px] w-[50px] cursor-pointer items-center rounded-full border-none bg-primary p-1">
                      <input defaultChecked className="hidden peer" type="checkbox" />
                      <div className="h-5 w-5 rounded-full bg-white shadow-md transform translate-x-full"></div>
                    </label>
                  </div>

                  <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-purple-50 dark:bg-purple-900/30 flex items-center justify-center text-purple-600">
                        <span className="material-symbols-outlined">mail</span>
                      </div>
                      <p className="font-medium">Email Alerts</p>
                    </div>
                    <label className="relative flex h-[28px] w-[50px] cursor-pointer items-center rounded-full border-none bg-slate-200 dark:bg-slate-700 p-1">
                      <input className="hidden peer" type="checkbox" />
                      <div className="h-5 w-5 rounded-full bg-white shadow-md transform transition-transform"></div>
                    </label>
                  </div>

                  <div className="p-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center text-green-600">
                        <span className="material-symbols-outlined">sms</span>
                      </div>
                      <p className="font-medium">SMS Notifications</p>
                    </div>
                    <label className="relative flex h-[28px] w-[50px] cursor-pointer items-center rounded-full border-none bg-primary p-1">
                      <input defaultChecked className="hidden peer" type="checkbox" />
                      <div className="h-5 w-5 rounded-full bg-white shadow-md transform translate-x-full"></div>
                    </label>
                  </div>
                </div>
              </section>

              {/* Privacy & Security */}
              <section>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Privacy & Security</h3>
                <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
                  <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center text-red-600">
                        <span className="material-symbols-outlined">lock</span>
                      </div>
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-xs text-slate-500">Secure your account with 2FA</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-green-600 bg-green-100 dark:bg-green-900/40 px-2 py-1 rounded">Enabled</span>
                  </div>

                  <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400">
                        <span className="material-symbols-outlined">visibility_off</span>
                      </div>
                      <div>
                        <p className="font-medium">Privacy Settings</p>
                        <p className="text-xs text-slate-500">Manage who can see your activity</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                  </div>
                </div>
              </section>

              {/* Help & Support */}
              <section>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Help & Support</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-4 hover:border-primary transition-colors cursor-pointer group">
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <span className="material-symbols-outlined">help</span>
                    </div>
                    <div>
                      <p className="font-bold">Help Center</p>
                      <p className="text-xs text-slate-500">FAQs and documentation</p>
                    </div>
                  </div>

                  <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex items-center gap-4 hover:border-primary transition-colors cursor-pointer group">
                    <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <span className="material-symbols-outlined">chat_bubble</span>
                    </div>
                    <div>
                      <p className="font-bold">Contact Support</p>
                      <p className="text-xs text-slate-500">24/7 Live chat support</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Footer Actions */}
              <div className="pt-10 flex flex-col items-center gap-4 pb-12">
                <button className="w-full max-w-sm py-3 px-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                  Save All Changes
                </button>
                <Link href="/" className="text-red-600 font-medium hover:underline">
                  Log out of PayFlex
                </Link>
                <p className="text-xs text-slate-500">Version 2.4.1 (Build 890)</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
