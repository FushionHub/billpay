import React from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layouts/AppLayout';

export default function SendReviewPage() {
  return (
    <AppLayout>
      <div className="w-full max-w-[640px] px-4 py-8 mx-auto">
        {/* Progress Stepper */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex items-center text-primary">
            <span className="text-sm font-medium">Amount</span>
            <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
          </div>
          <div className="flex items-center text-primary">
            <span className="text-sm font-medium">Recipient</span>
            <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
          </div>
          <div className="flex items-center text-slate-900 dark:text-slate-100">
            <span className="text-sm font-bold">Review</span>
          </div>
        </div>

        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-slate-900 dark:text-slate-100 text-3xl font-bold leading-tight mb-2">Review & Confirm</h1>
          <p className="text-slate-500 dark:text-slate-400 text-base">Verify the transaction details before sending.</p>
        </div>

        {/* Transaction Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden mb-6">
          {/* Recipient Visual Header */}
          <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex items-center gap-4 border-b border-slate-200 dark:border-slate-800">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary overflow-hidden">
              <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxeJjU8d0slWgqfqnHBLP8QcfmjVe-JtsJ1yUrVcZsWJyvTWGTrIKFenXOCryoABfvFnW1QSBAsuQjMiH6S_MM_pDgyHTdnW0tuQlx3wy3tbSEFu4H6mzf2iWWx2hZUlb8XLbuMA-jceen32R-CLkmQCorUuv7RrAd838Pivn1_Mfdt_WiKGW7C7j6wcrK8AGblvzmbzRYEr3_vVaI9d5g_qC_8STYGN6EzyalD-VjHF-PaaoYMRNroIDtyzLCJ_zmWiZkW0GCh7wH" alt="Profile picture" />
            </div>
            <div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-0.5">Recipient</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Alex Johnson</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">alex.j@example.com</p>
            </div>
          </div>

          {/* Transaction Details List */}
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 dark:text-slate-400 text-sm">Transfer Amount</span>
              <span className="text-slate-900 dark:text-slate-100 font-semibold">$250.00</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 dark:text-slate-400 text-sm">Category</span>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base text-primary">home</span>
                <span className="text-slate-900 dark:text-slate-100 font-medium text-sm">Rent & Utilities</span>
              </div>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 dark:text-slate-400 text-sm">Transaction Fee</span>
              <span className="text-green-600 dark:text-green-400 font-medium text-sm">Free</span>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-slate-900 dark:text-slate-100 font-bold text-lg">Total to Send</span>
              <span className="text-primary font-extrabold text-2xl tracking-tight">$250.00</span>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="flex items-start gap-3 p-4 bg-primary/5 dark:bg-primary/10 rounded-lg border border-primary/10 mb-8">
          <span className="material-symbols-outlined text-primary text-xl mt-0.5">lock</span>
          <div className="text-sm leading-relaxed">
            <p className="text-slate-700 dark:text-slate-300">
              <span className="font-semibold">Secure Transaction:</span> Your payment is protected by 256-bit bank-grade encryption. The recipient will receive the funds instantly.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <Link href="/dashboard" className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">send</span>
            Confirm & Send $250.00
          </Link>
          <Link href="/send" className="block text-center w-full bg-transparent border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 font-semibold py-3 px-6 rounded-xl transition-all">
            Cancel Transaction
          </Link>
        </div>

        {/* Footnote */}
        <p className="mt-8 text-center text-xs text-slate-400 dark:text-slate-500">
          By confirming, you agree to PayFlexPayFlexPayFlex'sapos;sapos;s <a className="underline hover:text-primary" href="#">Terms of Service</a> and <a className="underline hover:text-primary" href="#">Privacy Policy</a>.
        </p>
      </div>
    </AppLayout>
  );
}
