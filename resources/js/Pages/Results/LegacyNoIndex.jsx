// @ts-nocheck
import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Trophy } from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';

export default function LegacyNoIndex({ archive, yearData, examTitle, meta }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    return (
        <div className="bg-slate-50 min-h-screen text-slate-900 font-sans flex flex-col">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-grow py-12 sm:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    {/* Consolidated Redirect Notice Banner */}
                    <div className="rounded-2xl bg-purple-50 border border-purple-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="flex items-start gap-3">
                            <Info className="w-5 h-5 text-[#280063] shrink-0 mt-0.5" />
                            <div>
                                <div className="text-xs font-extrabold uppercase tracking-wider text-[#280063]">
                                    Archived Annual Result Page
                                </div>
                                <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
                                    This annual URL is maintained for direct reference. View the updated consolidated yearwise showcase at{' '}
                                    <Link href={`${basePath}${archive.target_url}`} className="font-bold text-[#280063] underline">
                                        {archive.target_label}
                                    </Link>
                                    .
                                </p>
                            </div>
                        </div>

                        <Link
                            href={`${basePath}${archive.target_url}`}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs font-bold shrink-0 no-underline transition-colors"
                        >
                            <span>View Yearwise Hub</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    {/* Archive Card */}
                    <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black uppercase tracking-wider mb-3">
                            <Trophy className="w-3.5 h-3.5" />
                            <span>{archive.year} • PCP Sikar</span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
                            {archive.title}
                        </h1>

                        {yearData ? (
                            <div className="space-y-5">
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {yearData.summary}
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {yearData.stats?.map((st, idx) => (
                                        <div key={idx} className="rounded-2xl bg-[#E0DCFF] border border-purple-100 p-4">
                                            <div className="text-base font-black text-[#280063]">{st.value}</div>
                                            <div className="text-xs text-slate-500 mt-0.5">{st.label}</div>
                                        </div>
                                    ))}
                                </div>

                                <ul className="space-y-2 text-sm text-slate-700 list-none p-0 m-0">
                                    {yearData.highlights?.map((hl, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                            <span>{hl}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}

                        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                <ShieldCheck className="w-4 h-4 text-[#280063]" />
                                <span>Consolidated Under {examTitle}</span>
                            </span>

                            <div className="flex flex-wrap gap-2">
                                <Link
                                    href={`${basePath}${archive.target_url}`}
                                    className="px-4 py-2 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-extrabold text-xs no-underline transition-colors"
                                >
                                    {archive.target_label}
                                </Link>
                                <Link
                                    href={`${basePath}/results`}
                                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-purple-50 text-[#280063] font-bold text-xs no-underline transition-colors"
                                >
                                    All PCP Sikar Results
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <BlogFooter />
        </div>
    );
}
