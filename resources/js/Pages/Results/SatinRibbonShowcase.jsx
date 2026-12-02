// @ts-nocheck
import React from 'react';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

/**
 * Editorial Satin Ribbon Showcase
 * Inspired by React Bits Pro Hero 27 — an editorial showcase with a glossy
 * Royal Purple & Gold satin ribbon headline flowing smoothly across the page.
 */
export default function SatinRibbonShowcase() {
    const ribbonText =
        'AIR 1 NEET (720/720)  ✦  99.9768 %TILE JEE MAIN  ✦  1:4 IIT-JEE SELECTION RATIO  ✦  10,000+ DOCTORS & IITIANS  ✦  PRINCE EDUHUB SIKAR  ✦  AIR 1 NEET (720/720)  ✦  99.9768 %TILE JEE MAIN  ✦  1:4 IIT-JEE SELECTION RATIO  ✦  ';

    return (
        <section
            id="satin-ribbon-editorial"
            className="relative py-16 sm:py-24 bg-white overflow-hidden select-none border-t border-purple-100/70"
        >
            <style>{`
                @keyframes ribbonFlow {
                    0% { startOffset: 0%; }
                    100% { startOffset: -50%; }
                }
                .satin-ribbon-shadow {
                    filter: drop-shadow(0 22px 32px rgba(46, 8, 84, 0.24));
                }
            `}</style>

            {/* Subtle Editorial Ambient Backdrop */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_55%,rgba(91,64,207,0.06)_0%,rgba(255,193,7,0.04)_45%,transparent_75%)]"
            />

            {/* Top Editorial Typography & Annotations */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
                    <div className="max-w-2xl space-y-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-extrabold uppercase tracking-[0.2em]">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            <span>Editorial Merit Chronicle • 2009–2026</span>
                        </div>
                        <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-black text-[#0f172a] tracking-tight leading-[1.05] m-0">
                            Where Daily Discipline Flows Into{' '}
                            <span className="text-[#280063]">
                                National Ranks.
                            </span>
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:pb-1">
                        <p className="text-xs sm:text-sm text-slate-600 max-w-xs leading-relaxed m-0">
                            Every percentile and All-India Rank is built inside structured classrooms, 12-hour faculty doubt desks, and NCERT-first testing.
                        </p>
                        <Link
                            href="/courses"
                            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-purple-950/15 no-underline"
                        >
                            <span>Explore Programs</span>
                            <ArrowUpRight className="w-4 h-4 text-[#FFCC00]" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Full-Bleed Flowing Satin Ribbon Across the Page */}
            <div className="relative w-full overflow-hidden py-2 sm:py-4">
                <svg
                    viewBox="0 0 1440 240"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[116%] -ml-[8%] sm:w-full sm:ml-0 h-[155px] sm:h-[220px] lg:h-[250px] satin-ribbon-shadow overflow-visible"
                    preserveAspectRatio="none"
                >
                    <defs>
                        {/* Glossy Royal Purple -> Iris -> Gold -> Royal Purple Satin Gradient */}
                        <linearGradient id="pcpSatinGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#1e0438" />
                            <stop offset="22%" stopColor="#280063" />
                            <stop offset="45%" stopColor="#280063" />
                            <stop offset="55%" stopColor="#280063" />
                            <stop offset="78%" stopColor="#280063" />
                            <stop offset="100%" stopColor="#1e0438" />
                        </linearGradient>

                        {/* Specular Satin Highlight Edge */}
                        <linearGradient id="pcpSatinSheen" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                            <stop offset="30%" stopColor="rgba(255,193,7,0.55)" />
                            <stop offset="50%" stopColor="rgba(255,255,255,0.65)" />
                            <stop offset="70%" stopColor="rgba(255,193,7,0.45)" />
                            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                        </linearGradient>

                        {/* Flowing S-Curve Ribbon Path */}
                        <path
                            id="satinRibbonPath"
                            d="M -120,155 C 210,35 480,225 780,115 C 1060,12 1280,195 1580,82"
                        />
                    </defs>

                    {/* Outer Soft Satin Depth Ribbon */}
                    <use
                        href="#satinRibbonPath"
                        stroke="url(#pcpSatinGradient)"
                        strokeWidth="62"
                        strokeLinecap="round"
                    />

                    {/* Top Specular Satin Highlight */}
                    <use
                        href="#satinRibbonPath"
                        stroke="url(#pcpSatinSheen)"
                        strokeWidth="62"
                        strokeLinecap="round"
                        opacity="0.32"
                    />

                    {/* Crisp Golden Satin Edge Piping */}
                    <use
                        href="#satinRibbonPath"
                        stroke="#FFCC00"
                        strokeWidth="2"
                        strokeOpacity="0.45"
                        transform="translate(0, -28)"
                    />
                    <use
                        href="#satinRibbonPath"
                        stroke="#FFCC00"
                        strokeWidth="2"
                        strokeOpacity="0.35"
                        transform="translate(0, 28)"
                    />

                    {/* Flowing Editorial Headline Text Along the Satin Curve */}
                    <text
                        fill="#ffffff"
                        fontSize="20"
                        fontWeight="900"
                        letterSpacing="0.16em"
                        dominantBaseline="central"
                        className="font-sans uppercase"
                    >
                        <textPath href="#satinRibbonPath" startOffset="0%">
                            {ribbonText}
                            <animate
                                attributeName="startOffset"
                                from="0%"
                                to="-50%"
                                dur="26s"
                                repeatCount="indefinite"
                            />
                        </textPath>
                    </text>
                </svg>
            </div>

            {/* Bottom Editorial Proof Strip */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-4 sm:mt-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-purple-100">
                    <div className="flex items-center justify-between sm:justify-start gap-3">
                        <span className="text-xs font-black uppercase tracking-wider text-[#280063]">01 / Verified Legacy</span>
                        <span className="text-xs text-slate-500 font-medium">17+ Years in Sikar</span>
                    </div>
                    <div className="flex items-center justify-between sm:justify-center gap-3">
                        <span className="text-xs font-black uppercase tracking-wider text-[#280063]">02 / Classroom First</span>
                        <span className="text-xs text-slate-500 font-medium">Zero Dummy Batches</span>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-3">
                        <span className="text-xs font-black uppercase tracking-wider text-[#280063]">03 / Direct Mentorship</span>
                        <span className="text-xs text-slate-500 font-medium">12-Hr Faculty Desks</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
