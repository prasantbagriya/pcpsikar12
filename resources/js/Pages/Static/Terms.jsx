import React from 'react';
import { Head, Link } from '@inertiajs/react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import { FileText, Sparkles, ShieldAlert } from 'lucide-react';

export default function Terms() {
    return (
        <div className="bg-[#E0DCFF] dark:bg-[#070d1e] min-h-screen flex flex-col font-sans selection:bg-purple-800 selection:text-white">
            <Head>
                <title>Terms &amp; Conditions | PCP Sikar &amp; Sikar Education Hub</title>
                <meta name="description" content="Read the terms and conditions for using Sikar Education Hub and Prince Career Pioneer (PCP Sikar) admission information portal." />
            </Head>
            <GlobalNavbar />

            {/* PCP Hero Header */}
            <section className="relative pt-12 pb-20 md:pt-16 md:pb-24 bg-gradient-to-b from-[#280063] via-[#280063] to-[#120326] text-white overflow-hidden">
                <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-[#280063]/25 rounded-full blur-[140px] pointer-events-none" />
                <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[130px] pointer-events-none" />

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-purple-200/80 mb-5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full backdrop-blur-md">
                        <Link href="/" className="hover:text-amber-300 transition-colors">Home</Link>
                        <span>›</span>
                        <span className="text-amber-300 font-bold">Terms of Service</span>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-amber-300 text-xs font-black uppercase tracking-widest mb-4">
                        <FileText className="w-3.5 h-3.5 text-amber-400" />
                        <span>INSTITUTIONAL TERMS &amp; CONDITIONS</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black text-white tracking-normal leading-snug sm:leading-tight mb-3">
                        Terms of Service
                    </h1>

                    <p className="text-purple-100/80 text-xs sm:text-sm font-medium">
                        Last Updated: September 21, 2026 • User Agreement
                    </p>
                </div>
            </section>

            {/* Content Container */}
            <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 mb-20 relative z-20 flex-grow">
                <div className="bg-white dark:bg-[#280063] rounded-3xl border border-purple-100/90 dark:border-slate-800 shadow-xl shadow-purple-950/5 p-6 sm:p-12 text-slate-700 dark:text-slate-300 leading-relaxed space-y-6 text-sm sm:text-base">
                    
                    <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/80 dark:border-purple-800 text-xs sm:text-sm text-[#280063] dark:text-purple-200 font-medium">
                        Please read these terms and conditions carefully before using the Sikar Education Hub and PCP Sikar web portal.
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-[#280063] dark:text-white pt-4 border-t border-purple-100 dark:border-slate-800">
                        1. Acknowledgment &amp; Acceptance
                    </h2>
                    <p>
                        By accessing or using our Service, You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions, You may not access the Service.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-black text-[#280063] dark:text-white pt-4 border-t border-purple-100 dark:border-slate-800">
                        2. Academic &amp; Admission Guidelines
                    </h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>All course descriptions, batch schedules, faculty allocations, and fee details are indicative and subject to official confirmation during physical campus verification.</li>
                        <li>Scholarship awards granted through Prince Olympiad or P-SAT are governed by official scoring cutoffs and institutional verification.</li>
                        <li>Campus residential admissions require compliance with PCP Sikar's Zero-Mobile Phone policy and daily discipline schedule.</li>
                    </ul>

                    <h2 className="text-xl sm:text-2xl font-black text-[#280063] dark:text-white pt-4 border-t border-purple-100 dark:border-slate-800">
                        3. Intellectual Property Rights
                    </h2>
                    <p>
                        All original content, features, pedagogical course outlines, institutional badges, and curriculum layouts remain the exclusive property of Prince Eduhub and Prince Career Pioneer (PCP Sikar).
                    </p>

                    <h2 className="text-xl sm:text-2xl font-black text-[#280063] dark:text-white pt-4 border-t border-purple-100 dark:border-slate-800">
                        4. Governing Law &amp; Jurisdiction
                    </h2>
                    <p>
                        These Terms shall be governed and construed in accordance with the laws of Rajasthan, India, without regard to its conflict of law provisions. Any legal disputes shall be subject to the exclusive jurisdiction of the competent courts in Sikar, Rajasthan.
                    </p>

                    <h2 className="text-xl sm:text-2xl font-black text-[#280063] dark:text-white pt-4 border-t border-purple-100 dark:border-slate-800">
                        5. Questions &amp; Support
                    </h2>
                    <p className="font-semibold text-slate-900 dark:text-white">
                        Have questions regarding our terms? Contact our official legal &amp; admissions desk at <a href="mailto:pcpsikar@gmail.com" className="text-[#280063] hover:underline">pcpsikar@gmail.com</a> or call <a href="tel:9610892222" className="text-[#280063] hover:underline">9610-89-2222</a>.
                    </p>

                </div>
            </main>

            <BlogFooter />
        </div>
    );
}
