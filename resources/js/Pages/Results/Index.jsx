// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
} from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';
import { CounterItem, parseCounterStat } from '../HomeComponents/PcpStatsBanner';
import {
    ImageLightboxModal,
    TopperStoryModal,
} from './ResultComponents';
import TopperStrategyMarquee from './TopperStrategyMarquee';
import { DEFAULT_TOPPERS } from './JeeMain';

export default function ResultsIndex({ catalog, meta }) {
    const [activeRankerModal, setActiveRankerModal] = useState(null);
    const [lightboxBanner, setLightboxBanner] = useState(null);
    const [activeScholarIdx, setActiveScholarIdx] = useState(0);
    const [isScholarAutoPaused, setIsScholarAutoPaused] = useState(false);

    const scholarsList = DEFAULT_TOPPERS;
    const activeScholar = scholarsList[activeScholarIdx] || scholarsList[0];

    // Smooth auto-advancing cycle through topper quotes every 4.5 seconds
    useEffect(() => {
        if (isScholarAutoPaused || !scholarsList.length) return;
        const interval = setInterval(() => {
            setActiveScholarIdx((prev) => (prev + 1) % scholarsList.length);
        }, 4500);
        return () => clearInterval(interval);
    }, [isScholarAutoPaused, scholarsList.length]);

    const overviewStats = catalog?.overviewStats || [];
    const topRankers = catalog?.topRankers || [];
    const archiveFolders = catalog?.folders || [];

    // Five flagship PCP Sikar verified result engagements rendered in Quorum sticky stack
    const fiveResultEngagements = [
        {
            category: 'JEE MAIN • SESSION-1',
            indexLabel: '01 / 2026',
            title: '99.9768 %tile Sikar Coaching Topper & 6 of Top 11 Scholars',
            summary: 'Navdeep Mann led Sikar district directly from Class XII integrated classrooms, anchored by six toppers inside Sikar’s top eleven and 75+ scholars scoring 99+ percentile.',
            metric: '99.9768%',
            metricLabel: 'highest NTA percentile — Navdeep Mann (With XII)',
            linkLabel: 'Explore JEE Main 2026',
            linkHref: '/results/jee-main',
            image: '/uploads/pcp/JeeMain2026.webp',
            imageAlt: 'PCP Sikar JEE Main 2026 Result Poster',
            isPoster: true,
        },
        {
            category: 'NEET-UG • ALL-INDIA LEGACY',
            indexLabel: '02 / 2024–26',
            title: 'Historic Regular Classroom AIR 1 (720/720) & Top-100 AIIMS Seats',
            summary: 'Devesh Joshi created Sikar coaching history with a perfect 720/720 AIR 1 score followed by Saurabh Agarwal (AIR 87) and 1,150+ government MBBS placements.',
            metric: 'AIR 1 · 720',
            metricLabel: 'first regular classroom NEET-UG AIR 1 in Sikar',
            linkLabel: 'Explore NEET-UG Archive',
            linkHref: '/results/neet',
            image: '/uploads/pcp/Neet-2026.webp',
            imageAlt: 'PCP Sikar NEET-UG Result Showcase',
            isPoster: true,
        },
        {
            category: 'JEE ADVANCED • IIT MERIT',
            indexLabel: '03 / 2025–26',
            title: 'AIR 225 Sikar Topper & Four Classroom Ranks Under AIR 800',
            summary: 'One in every four qualifying Super-50 and integrated JEE Advanced students secured direct IIT admission into Bombay, Delhi, Roorkee, and Kanpur.',
            metric: '1 in 4',
            metricLabel: 'IIT selection conversion ratio across classrooms',
            linkLabel: 'Explore JEE Advanced Ranks',
            linkHref: '/results/jee-advanced',
            image: '/uploads/pcp/JeeAdv-2026.webp',
            imageAlt: 'PCP Sikar JEE Advanced 2026 Toppers',
            isPoster: true,
        },
        {
            category: 'JEE MAIN • DUAL SESSION CLUB',
            indexLabel: '04 / 2025',
            title: '102+ Classroom Scholars Scoring Above the 99 Percentile Mark',
            summary: 'Year-round faculty stability across January and April NTA sessions pushed 62+ students into the 99.9+ club and converted 380+ premier NIT & IIIT seats.',
            metric: '102+',
            metricLabel: 'verified students above 99+ percentile in 2025',
            linkLabel: 'Inspect 2025 JEE Main',
            linkHref: '/results/jee-main#year-2025',
            image: '/uploads/pcp/pcp_classroom_smart_board.png',
            imageAlt: 'PCP Sikar Smart Board Classroom Instruction',
            isPoster: false,
        },
        {
            category: 'TESTING & MENTORSHIP ECOSYSTEM',
            indexLabel: '05 / 2023–26',
            title: '500+ NTA CBT Terminals & 12-Hour Resident Faculty Doubt Desks',
            summary: 'Early syllabus completion paired with dedicated computer-based mock testing and permanent resident IITian & Doctor mentors from 8:00 AM to 8:00 PM daily.',
            metric: '500+',
            metricLabel: 'dedicated NTA CBT computer testing stations',
            linkLabel: 'View All Courses',
            linkHref: '/courses',
            image: '/uploads/pcp/pcp_doubt_counter_mentoring.png',
            imageAlt: 'PCP Sikar 12-Hour Faculty Doubt Mentoring',
            isPoster: false,
        },
    ];

    return (
        <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-purple-800 selection:text-white">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-grow">
                {/* ========================================================================= */}
                {/* 1. COMPACT CREATIVE HERO WITH 3D TROPHY STAGE ON PURE WHITE CANVAS        */}
                {/* ========================================================================= */}
                <section
                    id="results-hero"
                    style={{
                        backgroundColor: '#ffffff',
                        backgroundImage:
                            'radial-gradient(ellipse 68% 74% at 80% 34%, rgba(124, 58, 237, 0.14) 0%, rgba(167, 139, 250, 0.08) 46%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #E0DCFF 72%, #ffffff 100%)',
                    }}
                    className="relative bg-white pt-6 pb-8 lg:pt-8 lg:pb-11 overflow-hidden"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                            {/* Left High-Impact Editorial Column */}
                            <div className="lg:col-span-6 space-y-4">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-bold uppercase tracking-wider shadow-sm">
                                    <span className="w-2 h-2 rounded-full bg-[#7c3aed] animate-pulse shrink-0" aria-hidden="true" />
                                    <span>100% Classroom Selections • Audited 2023–2026</span>
                                </div>

                                <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-slate-900 tracking-normal leading-[1.12] m-0">
                                    PCP Sikar{' '}
                                    <span className="text-[#280063] underline decoration-[#280063]/35 underline-offset-8">Results</span>
                                </h1>

                                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal max-w-xl m-0">
                                    Verifiable entrance outcomes across <strong>NEET-UG</strong>, <strong>JEE Advanced</strong>, and <strong>JEE Main</strong>—guided by permanent resident IITian &amp; Doctor faculty, 12-hour daily doubt desks, and zero purchased DLP ranks.
                                </p>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                                    <a
                                        href="#topper-marquee"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Watch Toppers Track</span>
                                        <ArrowUpRight className="w-4 h-4 text-purple-200" />
                                    </a>
                                    <a
                                        href="#scholar-words"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#D8CCFC] text-[#280063] border border-purple-200/80 font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Scholar Stories</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>

                                {/* Compact High-Impact Proof Micro-KPIs */}
                                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1 max-w-lg">
                                    <div className="rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm">
                                        <div className="text-xs sm:text-base font-black text-[#280063] leading-tight">AIR 1</div>
                                        <div className="text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5">NEET 720/720</div>
                                    </div>
                                    <div className="rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm">
                                        <div className="text-xs sm:text-base font-black text-[#280063] leading-tight">99.9768%</div>
                                        <div className="text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5">JEE Sikar #1</div>
                                    </div>
                                    <div className="rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm">
                                        <div className="text-xs sm:text-base font-black text-[#280063] leading-tight">10,000+</div>
                                        <div className="text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5">Doctors &amp; IITians</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Compact Creative Stage: Clean Layered Tilted Frame & Bespoke 3D Trophy Visual */}
                            <div className="lg:col-span-6 relative">
                                {/* Tilted Soft Purple Backplate Adding Creative Depth */}
                                <div
                                    className="hidden sm:block absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-[#280063]/15 via-purple-300/30 to-white/60 -rotate-[2deg] pointer-events-none"
                                    aria-hidden="true"
                                />

                                <div className="relative h-[300px] sm:h-[330px] lg:h-[355px] rounded-3xl overflow-hidden bg-[#E0DCFF] border border-purple-200/80 shadow-[0_22px_50px_-14px_rgba(46,8,84,0.20)]">
                                    <img
                                        src="/uploads/pcp/results_hero_showcase.jpg"
                                        alt="PCP Sikar JEE & NEET National Excellence Trophy and Verified Trajectory"
                                        className="w-full h-full object-cover object-center block"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 2. OUR IMPACT IN NUMBERS ROYAL PURPLE BANNER ("Future Doctors Produced")   */}
                {/* ========================================================================= */}
                <section
                    id="impact-numbers"
                    style={{
                        backgroundColor: '#ffffff',
                        backgroundImage:
                            'radial-gradient(ellipse 76% 62% at 50% 52%, rgba(139, 92, 246, 0.08) 0%, rgba(196, 181, 253, 0.04) 55%, rgba(255, 255, 255, 0) 84%)',
                    }}
                    className="py-8 sm:py-12 bg-white"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Home-Style Royal Purple Impact Grid Highlighting "Future Doctors Produced" */}
                        <div className="rounded-3xl bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] p-6 sm:p-10 text-white shadow-lg relative overflow-hidden">
                            <div className="absolute -top-20 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute -bottom-20 right-1/4 w-72 h-72 bg-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" />

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pb-6 border-b border-purple-400/20 relative z-10">
                                <div className="lg:col-span-5">
                                    <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight m-0">
                                        Our Impact <span className="text-[#FFCC00] font-bold">in Numbers</span>
                                    </h2>
                                </div>
                                <div className="lg:col-span-7">
                                    <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed m-0">
                                        Academic discipline, permanent resident IITian &amp; Doctor faculty, and 12-hour daily doubt counters—building India’s top medical and engineering ranks directly from classrooms.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 relative z-10">
                                {overviewStats.map((stat, idx) => {
                                    const parsed = parseCounterStat(stat.value);
                                    if (!parsed.isNumeric) {
                                        return (
                                            <div key={idx} className="text-left">
                                                <div className="text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight tabular-nums leading-none">
                                                    {stat.value}
                                                </div>
                                                <div className="text-xs sm:text-[13.5px] font-bold text-white mt-1.5 sm:mt-2">
                                                    {stat.label}
                                                </div>
                                                <div className="text-xs font-medium text-white mt-0.5">
                                                    {stat.sub}
                                                </div>
                                            </div>
                                        );
                                    }
                                    return (
                                        <CounterItem
                                            key={idx}
                                            end={parsed.end}
                                            prefix={parsed.prefix}
                                            postfix={parsed.postfix}
                                            label={stat.label}
                                            subtitle={stat.sub}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3. RESULTS ACROSS EVERY STREAM (Exact 3-Card Stage Layout)                */}
                {/* ========================================================================= */}
                <section id="results-streams" className="py-14 sm:py-20 bg-[#f8fafc] border-y border-purple-100/70 scroll-mt-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight m-0">
                                Results across every stream
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* Card 1: Featured NEET-UG Results */}
                            <div className="rounded-3xl bg-white border-2 border-[#280063] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-extrabold text-[#280063] mb-2">
                                        Medical Entrance • AIR 1 (720/720)
                                    </div>
                                    <h3 className="text-2xl sm:text-[26px] font-black text-slate-900 leading-tight m-0 mb-3">
                                        NEET-UG Medical Results
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                                        1,150+ MBBS seats, AIR 1 Devesh Joshi (720/720) &amp; AIR 87 Saurabh Agarwal (AIIMS Delhi).
                                    </p>
                                </div>
                                <div className="pt-6">
                                    <Link
                                        href="/results/neet"
                                        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline"
                                    >
                                        View Results
                                    </Link>
                                </div>
                            </div>

                            {/* Card 2: JEE Advanced Results */}
                            <div className="rounded-3xl bg-white border border-purple-100 hover:border-[#280063]/40 p-7 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-extrabold text-[#280063] mb-2">
                                        IIT Entrance • 1:4 Ratio
                                    </div>
                                    <h3 className="text-2xl sm:text-[26px] font-black text-slate-900 leading-tight m-0 mb-3">
                                        JEE Advanced Results
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                                        AIR 225 Sikar Topper (IIT Bombay), 4 ranks under AIR 800 &amp; 350+ IIT qualifiers.
                                    </p>
                                </div>
                                <div className="pt-6">
                                    <Link
                                        href="/results/jee-advanced"
                                        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#f1f5f9] hover:bg-[#D8CCFC] text-[#280063] font-bold text-xs sm:text-sm transition-colors no-underline"
                                    >
                                        View Results
                                    </Link>
                                </div>
                            </div>

                            {/* Card 3: JEE Main Results */}
                            <div className="rounded-3xl bg-white border border-purple-100 hover:border-[#280063]/40 p-7 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between">
                                <div>
                                    <div className="text-xs font-extrabold text-[#280063] mb-2">
                                        NTA CBT • 99.9768 %tile
                                    </div>
                                    <h3 className="text-2xl sm:text-[26px] font-black text-slate-900 leading-tight m-0 mb-3">
                                        JEE Main Results
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                                        6 of Sikar’s Top 11 toppers, 102+ in 99+ %tile club &amp; 500+ annual qualifiers.
                                    </p>
                                </div>
                                <div className="pt-6">
                                    <Link
                                        href="/results/jee-main"
                                        className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#f1f5f9] hover:bg-[#D8CCFC] text-[#280063] font-bold text-xs sm:text-sm transition-colors no-underline"
                                    >
                                        View Results
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3B. CONTINA-INSPIRED TOPPERS STRATEGY SHOWCASE (Right-to-Left Marquee)     */}
                {/* ========================================================================= */}
                <TopperStrategyMarquee
                    rankers={topRankers}
                    onSelectTopper={setActiveRankerModal}
                />

                {/* ========================================================================= */}
                {/* 4B. IN THE SCHOLAR'S WORDS - AUTO-SCROLLING PULL-QUOTE SWITCHER           */}
                {/* ========================================================================= */}
                {activeScholar && (
                    <section
                        id="scholar-words"
                        onMouseEnter={() => setIsScholarAutoPaused(true)}
                        onMouseLeave={() => setIsScholarAutoPaused(false)}
                        className="py-14 sm:py-20 bg-gradient-to-b from-[#280063] via-[#280063] to-[#130124] text-white relative overflow-hidden"
                    >
                        <style>{`
                            @keyframes scholarFadeIn {
                                0% { opacity: 0; transform: translateY(6px); }
                                100% { opacity: 1; transform: translateY(0); }
                            }
                            @keyframes scholarProgressBar {
                                0% { width: 0%; }
                                100% { width: 100%; }
                            }
                        `}</style>

                        <div className="absolute -top-24 right-1/4 w-[480px] h-[240px] bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
                        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                            <div className="flex items-center justify-end mb-5">
                                <span className="text-xs font-semibold text-purple-300/70 inline-flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${isScholarAutoPaused ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'}`} />
                                    <span>{isScholarAutoPaused ? 'Paused on hover' : 'Auto-playing'}</span>
                                </span>
                            </div>

                            <div
                                key={`quote-${activeScholarIdx}`}
                                style={{ animation: 'scholarFadeIn 0.5s ease-out' }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-white/10"
                            >
                                <div className="lg:col-span-9">
                                    <blockquote className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-snug text-white m-0">
                                        “{activeScholar.quote}”
                                    </blockquote>
                                </div>
                                <div className="lg:col-span-3 lg:text-right text-xs text-purple-200/85 space-y-1">
                                    <div className="font-black text-white text-sm">{activeScholar.name}</div>
                                    <div className="font-medium">{activeScholar.rank} • {activeScholar.college}</div>
                                    <button
                                        type="button"
                                        onClick={() => setActiveRankerModal(activeScholar)}
                                        className="inline-flex items-center gap-1 font-bold text-purple-200 hover:text-white underline underline-offset-4 cursor-pointer pt-1"
                                    >
                                        <span>Read profile</span>
                                        <ArrowRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {/* Interactive Topper Switcher Strip with Progress Indicator */}
                            <div className="pt-6 flex flex-wrap items-center gap-6">
                                {scholarsList.slice(0, 6).map((t, idx) => {
                                    const active = idx === activeScholarIdx;
                                    return (
                                        <button
                                            key={`${t.name}-${t.year}-${idx}`}
                                            type="button"
                                            onClick={() => setActiveScholarIdx(idx)}
                                            className={`relative inline-flex items-center gap-2.5 text-left transition-all duration-300 cursor-pointer pb-2 ${
                                                active ? 'opacity-100 scale-102' : 'opacity-50 hover:opacity-85'
                                            }`}
                                        >
                                            <div
                                                className={`w-9 h-9 rounded-full overflow-hidden bg-gradient-to-b from-[#3d1172] to-[#280063] shrink-0 transition-all ${
                                                    active ? 'ring-2 ring-white shadow-lg' : 'ring-1 ring-white/25'
                                                }`}
                                            >
                                                <img src={t.image} alt={t.name} className="w-full h-full object-cover object-top" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-semibold text-white leading-tight">{t.name}</div>
                                                <div className="text-xs text-purple-200/85">{t.rank}</div>
                                            </div>

                                            {/* Progress indicator under active topper */}
                                            {active && !isScholarAutoPaused && (
                                                <span
                                                    key={`prog-${activeScholarIdx}`}
                                                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-300 via-amber-300 to-white rounded-full"
                                                    style={{ animation: 'scholarProgressBar 4.5s linear forwards' }}
                                                />
                                            )}
                                            {active && isScholarAutoPaused && (
                                                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-300 rounded-full" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* ========================================================================= */}
                {/* 6. EXPLORE OTHER PCP SIKAR RESULT ARCHIVES                                */}
                {/* ========================================================================= */}
                {archiveFolders.length > 0 && (
                    <section id="other-result-archives" className="py-12 bg-white border-t border-purple-100/60">
                        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5">
                                Explore Other PCP Sikar <span className="text-[#280063]">Result Archives</span>
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                {archiveFolders.map((of) => (
                                    <Link
                                        key={of.id}
                                        href={of.url}
                                        className="rounded-2xl bg-[#E0DCFF] p-5 border border-purple-200/80 hover:border-[#280063] hover:shadow-md transition-all flex items-center justify-between gap-4 no-underline group"
                                    >
                                        <div>
                                            <span className="text-xs font-bold uppercase tracking-wider text-[#280063] bg-white px-2.5 py-0.5 rounded-md border border-purple-100">
                                                {of.headlineMetric}
                                            </span>
                                            <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-[#280063] mt-2">
                                                {of.title}
                                            </h3>
                                            <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                                                {of.headlineSub}
                                            </p>
                                        </div>
                                        <span className="w-10 h-10 rounded-full bg-white group-hover:bg-[#280063] text-[#280063] group-hover:text-white flex items-center justify-center shrink-0 transition-colors shadow-2xs">
                                            <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <TopperStoryModal ranker={activeRankerModal} onClose={() => setActiveRankerModal(null)} />
            <ImageLightboxModal banner={lightboxBanner} onClose={() => setLightboxBanner(null)} />
            <BlogFooter />
        </div>
    );
}
