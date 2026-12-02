import React from 'react';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-[#f8fafc] dark:bg-[#140424] font-sans selection:bg-[#ffc107]/30 selection:text-[#2e0854] relative overflow-hidden px-4 py-12">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-[#2e0854]/10 dark:bg-[#2e0854]/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-[#ffc107]/15 dark:bg-[#ffc107]/15 rounded-full blur-3xl pointer-events-none"></div>

            <div className="w-full max-w-md relative z-10">
                {/* Brand Logo */}
                <div className="flex flex-col items-center mb-8 text-center">
                    <Link href={`${basePath}/`} className="group flex items-center gap-3 no-underline">
                        <div className="h-12 px-3 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-200/80 dark:border-slate-800 group-hover:scale-105 transition-all">
                            <img
                                src={`${basePath}/uploads/2026/07/Logo_sikareducationhub.png`}
                                alt="PCP Sikar Logo"
                                className="h-8 w-auto object-contain"
                            />
                        </div>
                        <div className="text-left">
                            <span className="block text-xl font-extrabold text-[#2e0854] dark:text-white tracking-tight">
                                PCP Sikar
                            </span>
                            <span className="block text-xs font-semibold text-amber-600 dark:text-[#ffc107] uppercase tracking-wider">
                                Prince Career Pioneer
                            </span>
                        </div>
                    </Link>
                </div>

                {/* Main Card Container */}
                <div className="bg-white dark:bg-[#1c0333] rounded-3xl p-8 sm:p-10 shadow-2xl shadow-purple-950/10 dark:shadow-black/40 border border-slate-200/80 dark:border-purple-900/50 backdrop-blur-xl">
                    {children}
                </div>

                {/* Footer copyright */}
                <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
                    &copy; {new Date().getFullYear()} PCP Sikar. All rights reserved.
                </div>
            </div>
        </div>
    );
}
