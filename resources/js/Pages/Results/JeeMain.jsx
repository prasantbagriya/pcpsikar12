// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Award,
    BarChart3,
    Calendar,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Plus,
    ShieldCheck,
    Sparkles,
    TrendingUp,
    X,
    ZoomIn,
} from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';
import PcpFaqSection from '../HomeComponents/PcpFaqSection';
import {
    ImageLightboxModal,
    TopperSpotlightCard,
    TopperStoryModal,
} from './ResultComponents';
import QuorumStickySection from './QuorumStickySection';
import PerformanceComparisonChart from './PerformanceComparisonChart';
import TopperConstellationSection from './TopperConstellationSection';

export const DEFAULT_TOPPERS = [
    {
        name: 'Navdeep Mann',
        rank: '99.9768 %tile',
        tag: 'Sikar Topper',
        college: 'With XII • IIT Delhi',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/navdeep.png',
        quote: 'Consistent resident IITian mentorship and full-length CBT labs turned Class XII preparation into Sikar’s top percentile and IIT Delhi rank.',
    },
    {
        name: 'Vivek Gupta',
        rank: '99.9677 %tile',
        tag: 'Super-50 Batch',
        college: 'IIT Bombay',
        year: '2025',
        image: '/uploads/pcp/jee_main_toppers/vivek.png',
        quote: 'Same faculty continuity from day one and 12-hour one-on-one doubt counters enabled 99.9677 percentile in Main and AIR 225 in Advanced.',
    },
    {
        name: 'Vikas Dhakharwal',
        rank: '99.9519 %tile',
        tag: 'With XII',
        college: 'IIT Kanpur Qualified',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/vikas.png',
        quote: 'Weekly Sunday mock audits and error notebooks eliminated silly calculation traps across Session-1 and JEE Advanced.',
    },
    {
        name: 'Nikhil',
        rank: '99.9478 %tile',
        tag: 'With XII',
        college: 'Premier NIT / IIT',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/nikhil.png',
        quote: 'Supervised evening study hours and immediate concept resolution helped maintain accuracy above 99.9 percentile.',
    },
    {
        name: 'Braj Kishor Meena',
        rank: '99.9451 %tile',
        tag: 'With XII',
        college: 'IIT Roorkee Qualified',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/braj.png',
        quote: 'Early syllabus completion before January Session-1 gave four full months for multi-cycle NTA revision tests.',
    },
    {
        name: 'Rahul Kumawat',
        rank: '99.9423 %tile',
        tag: 'Target Batch',
        college: 'Premier NIT / IIIT',
        year: '2025',
        image: '/uploads/pcp/jee_main_toppers/rahul.png',
        quote: 'Structured DPPs and 500+ NTA computer labs calibrated exam speed and confidence under pressure.',
    },
];

/**
 * Clean soft-rounded media viewer with subtle slide dots & prev/next controls (no header label or zoom).
 */
function CompactResultMedia({ yr, aspectClass = 'h-auto w-full' }) {
    const slides =
        yr.slides && yr.slides.length > 0
            ? yr.slides
            : [{ image: yr.banner, caption: yr.title }];

    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        setActiveSlide(0);
    }, [yr.year]);

    const current = slides[activeSlide] || slides[0];
    const hasMultiple = slides.length > 1;

    return (
        <div className="rounded-2xl bg-[#E0DCFF] p-3 flex flex-col justify-between gap-2.5">
            <div className="relative rounded-xl overflow-hidden bg-white group">
                <img
                    src={current.image}
                    alt={current.caption || yr.title}
                    className={`${aspectClass} object-contain block transition-transform duration-500`}
                    loading="lazy"
                />
                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            onClick={() => setActiveSlide((i) => (i - 1 + slides.length) % slides.length)}
                            aria-label="Previous slide"
                            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveSlide((i) => (i + 1) % slides.length)}
                            aria-label="Next slide"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </>
                )}
            </div>

            {hasMultiple && (
                <div className="flex items-center justify-center gap-1.5 pt-0.5">
                    {slides.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`View slide ${idx + 1}`}
                            className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                idx === activeSlide ? 'w-5 bg-[#280063]' : 'w-1.5 bg-purple-200 hover:bg-purple-400'
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

/**
 * Interactive Session Breakdown Modal opened by "Explore JEE Main Result YYYY".
 */
function ExploreSessionModal({ session, onClose, onZoom, onSelectRanker }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    useEffect(() => {
        if (!session) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [session, onClose]);

    if (!session) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div
                className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] p-5 sm:p-6 text-white relative shrink-0">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-[#280063] text-xs font-black uppercase tracking-wider mb-2">
                        {session.badge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-tight pr-8">
                        {session.cardHeading || session.title}
                    </h3>
                    <p className="text-xs text-purple-200 font-normal mt-1">{session.driver}</p>
                </div>

                <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                        {session.summary}
                    </p>

                    <div className="grid grid-cols-3 border border-purple-200/60 rounded-2xl divide-x divide-purple-100">
                        {(session.stats || []).map((st, idx) => (
                            <div key={idx} className="p-3.5 text-center">
                                <div className="text-base sm:text-lg font-black text-[#280063]">{st.value}</div>
                                <div className="text-xs font-bold text-slate-600 mt-0.5">{st.label}</div>
                            </div>
                        ))}
                    </div>

                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-none p-0 m-0">
                        {(session.highlights || []).map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{hl}</span>
                            </li>
                        ))}
                    </ul>

                    {session.rankers && session.rankers.length > 0 && (
                        <div>
                            <div className="text-xs font-semibold uppercase tracking-wider text-[#280063] mb-2.5">
                                Featured Classroom Toppers
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {session.rankers.map((r, rIdx) => (
                                    <TopperSpotlightCard
                                        key={rIdx}
                                        ranker={{
                                            ...r,
                                            examLabel: r.tag || 'JEE Main',
                                            year: session.year,
                                            score: r.rank,
                                        }}
                                        onSelect={(rk) => {
                                            onClose();
                                            onSelectRanker(rk);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t border-purple-100 flex flex-wrap items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                onClose();
                                onZoom({ src: session.banner, title: session.cardHeading || session.title });
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E0DCFF] hover:bg-[#e8e1f5] text-[#280063] text-xs font-semibold cursor-pointer"
                        >
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>Inspect Full Result Poster</span>
                        </button>

                        {session.legacyUrl && (
                            <Link
                                href={`${basePath}${session.legacyUrl}`}
                                rel="nofollow"
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs font-semibold no-underline transition-colors"
                            >
                                <span>Open {session.year} Summary Page</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function JeeMain({ exam, folders, meta }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    const years = exam?.years || [];
    const featured2026 = years.find((y) => y.year === '2026') || years[0];
    const featured2025 = years.find((y) => y.year === '2025') || null;
    const featured2024 = years.find((y) => y.year === '2024') || null;
    const archivedYears = years.filter((y) => !['2026', '2025', '2024'].includes(y.year));

    // Build rich single-topper showcase list merging controller data + verified quotes
    const rawRankers = years.flatMap((y) =>
        (y.rankers || []).map((r) => ({
            ...r,
            year: y.year,
            examLabel: r.tag || 'JEE Main',
            score: r.rank,
            classroomMode: r.tag,
        }))
    );

    const topperRoster = (rawRankers.length >= 6 ? rawRankers.slice(0, 6) : DEFAULT_TOPPERS).map((rk, i) => ({
        ...rk,
        quote: rk.quote || DEFAULT_TOPPERS[i]?.quote || DEFAULT_TOPPERS[0].quote,
    }));

    const [selectedArchiveYear, setSelectedArchiveYear] = useState(archivedYears[0]?.year || '');
    const [activeRankerModal, setActiveRankerModal] = useState(null);
    const [activeExploreModal, setActiveExploreModal] = useState(null);
    const [lightboxBanner, setLightboxBanner] = useState(null);

    const currentArchiveYearData = archivedYears.find((y) => y.year === selectedArchiveYear) || archivedYears[0] || null;
    const overall = exam?.overallAchievements || null;
    const otherFolders = (folders || []).filter((f) => f.id !== (exam?.slug || 'jee-main'));

    // Five JEE Main start-to-finish academic & outcome engagements for Quorum Sticky Stacking Deck
    const jeeMainFiveEngagements = [
        {
            category: 'JEE MAIN • SESSION-1 TOPPER',
            indexLabel: '01 / 2026',
            title: '99.9768 %tile — Navdeep Mann & 6 of Sikar’s Top 11',
            summary: 'Led all coaching institutes in Sikar with Navdeep Mann topping Session-1 alongside Class XII boards, backed by 75+ scholars scoring above 99 percentile.',
            metric: '99.9768%',
            metricLabel: 'peak NTA percentile alongside Class XII Boards',
            linkLabel: 'Explore 2026 breakdown',
            onAction: () => featured2026 && setActiveExploreModal(featured2026),
            image: '/uploads/pcp/JeeMain2026.webp',
            imageAlt: 'PCP Sikar JEE Main 2026 Toppers Poster',
            isPoster: true,
        },
        {
            category: 'JEE MAIN • 99+ CLUB',
            indexLabel: '02 / 2025',
            title: '102+ Scholars in the 99+ Percentile Bracket Across Dual Sessions',
            summary: 'Vivek Gupta (99.9677 %tile) and Rahul Kumawat (99.9423 %tile) spearheaded 62+ scholars above 99.9 percentile and 380+ direct Premier NIT/IIIT admissions.',
            metric: '102+',
            metricLabel: 'regular classroom students scoring above 99+ %tile',
            linkLabel: 'Inspect 2025 session',
            onAction: () => sideBySideYears[0] && setActiveExploreModal(sideBySideYears[0]),
            image: '/uploads/pcp/JeeSlide-2026.jpg',
            imageAlt: 'PCP Sikar High-Percentile Cohort Showcase',
            isPoster: true,
        },
        {
            category: 'NTA CBT INFRASTRUCTURE',
            indexLabel: '03 / LABS',
            title: '500+ Computer-Based Testing Systems for Exam Temperament',
            summary: 'Early October syllabus completion opens four dedicated months of simulated NTA-interface mock exams, calibrating speed, accuracy, and onscreen navigation.',
            metric: '500+',
            metricLabel: 'dedicated NTA-pattern CBT terminals in Sikar',
            linkLabel: 'View JEE programs',
            linkHref: '/best-jee-coaching-in-sikar',
            image: '/uploads/pcp/pcp_classroom_smart_board.png',
            imageAlt: 'PCP Sikar Classroom Lecture & Smart Board',
            isPoster: false,
        },
        {
            category: 'DAILY DOUBT & MENTORSHIP',
            indexLabel: '04 / SUPPORT',
            title: '12-Hour Permanent IITian Faculty Doubt Counters Every Day',
            summary: 'Every weekly Sunday test mistake is logged into Personal Error Diaries and resolved one-on-one at permanent 8:00 AM to 8:00 PM campus doubt desks.',
            metric: '12 hrs',
            metricLabel: 'daily continuous resident IITian doubt support',
            linkLabel: 'Explore batch structure',
            linkHref: '/courses',
            image: '/uploads/pcp/pcp_doubt_counter_mentoring.png',
            imageAlt: 'PCP Sikar 1-on-1 Faculty Doubt Resolution',
            isPoster: false,
        },
        {
            category: 'RESIDENTIAL CONSISTENCY',
            indexLabel: '05 / CONVERSION',
            title: 'From High Main Percentiles Straight Into Top IITs & NITs',
            summary: 'Zero mid-session teacher shuffles ensure the same mentors guiding January JEE Main guide students through April improvements and JEE Advanced ranks.',
            metric: '740+',
            metricLabel: 'combined IIT & NIT seats across 2024–2026 cycles',
            linkLabel: 'Compare multi-year chart',
            linkHref: '#performance-chart',
            image: '/uploads/pcp/JeeAdv-2026.webp',
            imageAlt: 'PCP Sikar JEE Advanced Toppers Conversion',
            isPoster: true,
        },
    ];

    return (
        <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-purple-800 selection:text-white">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-grow">
                {/* ========================================================================= */}
                {/* 1. COMPACT CREATIVE HERO MATCHING RESULTS PAGE (with 3D Trophy Stage)     */}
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
                                <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-slate-900 tracking-normal leading-[1.12] m-0">
                                    PCP Sikar{' '}
                                    <span className="text-[#280063] underline decoration-[#280063]/35 underline-offset-8">
                                        JEE Mains Result: Yearwise
                                    </span>
                                </h1>

                                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal max-w-xl m-0">
                                    Discover PCP Sikar’s consistent year-by-year NTA JEE Main performance across Session-1 &amp; Session-2—led by Sikar topper Navdeep Mann (99.9768 %tile), 102+ achievers in the 99+ percentile club, and 100% regular classroom coaching outcomes.
                                </p>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap items-center gap-3 pt-0.5">
                                    <a
                                        href="#single-toppers"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Single Topper Honours</span>
                                        <ArrowUpRight className="w-4 h-4 text-purple-200" />
                                    </a>
                                    <a
                                        href="#yearwise-highlights"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#D8CCFC] text-[#280063] border border-purple-200/80 font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Yearwise Archives</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>

                                {/* Compact High-Impact Proof Micro-KPIs */}
                                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-1 max-w-lg">
                                    <div className="rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm">
                                        <div className="text-xs sm:text-base font-black text-[#280063] leading-tight">99.9768%</div>
                                        <div className="text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5">JEE Sikar #1</div>
                                    </div>
                                    <div className="rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm">
                                        <div className="text-xs sm:text-base font-black text-[#280063] leading-tight">06 / 11</div>
                                        <div className="text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5">Sikar Top 11</div>
                                    </div>
                                    <div className="rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm">
                                        <div className="text-xs sm:text-base font-black text-[#280063] leading-tight">102+</div>
                                        <div className="text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5">99+ Percentile</div>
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
                                        src="/uploads/pcp/jee_main_hero_excellence.jpg"
                                        alt="PCP Sikar JEE Main National Excellence Trophy and Verified Trajectory"
                                        className="w-full h-full object-cover object-center block"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3. CAPWISE h1-team SINGLE TOPPER PORTRAIT CONSTELLATION + DARK QUOTE STAGE*/}
                {/* ========================================================================= */}
                <TopperConstellationSection
                    topperRoster={topperRoster}
                    description="Six classroom scholars among Sikar’s top 11 percentiles—isolated cleanly here without studio box frames. Click any circular portrait to inspect their complete rank journey."
                    plusLabel="500+"
                    plusTitle="View all 500+ annual selections"
                    onSelectTopper={setActiveRankerModal}
                />



                {/* ========================================================================= */}
                {/* 3B. STICKY STACKING YEARWISE & ACHIEVER MILESTONES (Moved from /results)  */}
                {/* ========================================================================= */}
                <QuorumStickySection
                    id="jee-main-milestones"
                    eyebrow="JEE Main • Yearwise & Academic Milestones"
                    heading="Five milestones, start to finish."
                    subtitle="From Session-1 district dominance and 99+ percentile cohorts to 500+ NTA CBT labs and direct IIT/NIT conversions."
                    items={jeeMainFiveEngagements}
                    onZoom={setLightboxBanner}
                />

                {/* ========================================================================= */}
                {/* 4. YEAR-WISE JEE MAIN HIGHLIGHTS (CapWise h1-ins + h1-proc + Dropdown)    */}
                {/* ========================================================================= */}
                <section id="yearwise-highlights" className="py-14 sm:py-20 bg-[#E0DCFF] scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-purple-200/60">
                            <div>
                                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-slate-900 tracking-tight m-0">
                                    Year-Wise <span className="text-[#280063]">JEE Main Result Highlights</span>
                                </h2>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 max-w-md m-0">
                                Detailed verified records for 2026, 2025 &amp; 2024—plus interactive archive dropdown for earlier sessions.
                            </p>
                        </div>

                        {/* 2026 Featured Spotlight Highlight — Spacious 2-Tier Editorial Highlight Layout */}
                        {featured2026 && (
                            <article id="year-2026" className="rounded-[28px] bg-white border-2 border-[#280063] ring-4 ring-purple-100/80 shadow-[0_28px_70px_-18px_rgba(46,8,84,0.20)] overflow-hidden scroll-mt-20">
                                {/* Royal Purple Accent Top Bar */}
                                <div className="bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
                                    <div className="flex items-center gap-3">
                                        <span className="px-3 py-1 rounded-full bg-[#FFCC00] text-slate-950 text-xs font-black uppercase tracking-wider">
                                            Session 2026 • Highlight
                                        </span>
                                        <span className="text-xs sm:text-sm font-bold text-purple-100">
                                            {featured2026.badge}
                                        </span>
                                    </div>
                                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                                        <Award className="w-3.5 h-3.5" />
                                        <span>{featured2026.driver}</span>
                                    </span>
                                </div>

                                <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                                    {/* Top Row: Left Headline + Summary + 3 Big KPIs | Right Large 3-Slide Poster */}
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                        <div className="lg:col-span-6 space-y-5">
                                            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-tight m-0">
                                                {featured2026.cardHeading}
                                            </h3>
                                            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed m-0">
                                                {featured2026.summary}
                                            </p>

                                            {/* 3-Column Highlight KPI Strip */}
                                            <div className="grid grid-cols-3 gap-3">
                                                {(featured2026.stats || []).map((st, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={`rounded-2xl p-4 ${
                                                            idx === 0
                                                                ? 'bg-[#280063] text-white shadow-md'
                                                                : 'bg-[#E0DCFF] border border-purple-200/80 text-slate-900'
                                                        }`}
                                                    >
                                                        <div className={`text-xl sm:text-2xl font-black tabular-nums leading-none ${idx === 0 ? 'text-[#FFCC00]' : 'text-[#280063]'}`}>
                                                            {st.value}
                                                        </div>
                                                        <div className={`text-xs font-bold mt-1.5 ${idx === 0 ? 'text-purple-100' : 'text-slate-600'}`}>
                                                            {st.label}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3 pt-1">
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveExploreModal(featured2026)}
                                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-sm"
                                                >
                                                    <span>{featured2026.exploreLabel}</span>
                                                    <ArrowRight className="w-4 h-4" />
                                                </button>
                                                <Link
                                                    href={`${basePath}/results/jee-mains/2026`}
                                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E0DCFF] hover:bg-purple-100/70 text-[#280063] border border-purple-200/80 font-bold text-xs sm:text-sm transition-colors no-underline"
                                                >
                                                    <span>Full 2026 Report</span>
                                                    <ArrowUpRight className="w-4 h-4" />
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Right Interactive 3-Slide Visual Showcase */}
                                        <div className="lg:col-span-6">
                                            <CompactResultMedia yr={featured2026} />
                                        </div>
                                    </div>

                                    {/* Middle Row: Key Highlights & Takeaways Side-by-Side for Full Clarity */}
                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-purple-100">
                                        <div className="lg:col-span-7 rounded-2xl bg-[#E0DCFF] border border-purple-200/70 p-5 sm:p-6 space-y-3">
                                            <div className="text-xs font-black uppercase tracking-wider text-[#280063]">
                                                Key Highlights
                                            </div>
                                            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0">
                                                {(featured2026.highlights || []).map((hl, idx) => (
                                                    <li key={idx} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                        <span>{hl}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#E0DCFF] to-amber-50/70 border-l-4 border-[#280063] border-y border-r border-purple-200/60 p-5 sm:p-6 flex flex-col justify-center space-y-2">
                                            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#280063]">
                                                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                                <span>Takeaways from 2026 Result</span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                                                PCP Sikar produced <strong>6 of Sikar’s Top 11 toppers</strong> (~55% district top-rank share) directly from regular classrooms, led by Sikar Topper <strong>Navdeep Mann (99.9768 %tile)</strong> alongside Class XII boards—proving consistent resident faculty mentoring beats dummy schooling.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bottom Row: 2026 Achievers 4-Column Grid (Properly Visible Without Scrolling) */}
                                    {(featured2026.rankers || []).length > 0 && (
                                        <div className="rounded-2xl bg-[#E0DCFF] border border-purple-200/70 p-5 sm:p-6 space-y-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div>
                                                    <div className="text-xs font-black uppercase tracking-wider text-[#280063]">
                                                        2026 JEE Main Achievers
                                                    </div>
                                                    <p className="text-xs text-slate-500 m-0 mt-0.5">
                                                        Click any 2026 classroom topper to read their preparation strategy.
                                                    </p>
                                                </div>
                                                <a
                                                    href="#single-toppers"
                                                    className="inline-flex items-center gap-1 text-xs font-bold text-[#280063] hover:underline no-underline"
                                                >
                                                    <span>View Full Achievers Roster</span>
                                                    <ArrowUpRight className="w-3.5 h-3.5" />
                                                </a>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                                {featured2026.rankers.map((rk, rIdx) => (
                                                    <TopperSpotlightCard
                                                        key={rIdx}
                                                        ranker={{
                                                            ...rk,
                                                            year: '2026',
                                                            examLabel: rk.tag || 'JEE Main',
                                                            score: rk.rank,
                                                        }}
                                                        onSelect={(selected) => setActiveRankerModal(selected)}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </article>
                        )}

                        {/* Detailed Yearwise Cards for 2025 and 2024 — Bento Split Cards */}
                        <div className="grid grid-cols-1 gap-8">
                            {[featured2025, featured2024].filter(Boolean).map((yr, yrIdx) => (
                                <article
                                    key={yr.year}
                                    id={`year-${yr.year}`}
                                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-[28px] border border-purple-200/70 hover:border-[#280063]/45 p-6 sm:p-8 shadow-2xs hover:shadow-[0_20px_48px_-16px_rgba(46,8,84,0.14)] transition-all scroll-mt-20"
                                >
                                    <div className={`lg:col-span-5 ${yrIdx % 2 === 1 ? 'lg:order-2' : ''}`}>
                                        <CompactResultMedia
                                            yr={yr}
                                            aspectClass="aspect-[16/10] w-full object-cover"
                                            onZoom={setLightboxBanner}
                                        />
                                    </div>
                                    <div className={`lg:col-span-7 space-y-4 ${yrIdx % 2 === 1 ? 'lg:order-1' : ''}`}>
                                        <div className="flex flex-wrap items-center gap-2 text-xs">
                                            <span className="px-3 py-1 rounded-full bg-[#280063] text-white font-black">
                                                Session {yr.year}
                                            </span>
                                            <span className="px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] font-bold">
                                                {yr.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight m-0">
                                            {yr.cardHeading}
                                        </h3>

                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                                            {yr.summary}
                                        </p>

                                        <div className="grid grid-cols-3 gap-3">
                                            {(yr.stats || []).map((st, idx) => (
                                                <div key={idx} className="rounded-2xl bg-[#E0DCFF] border border-purple-100 p-3">
                                                    <div className="text-sm sm:text-lg font-black text-[#280063] tabular-nums">
                                                        {st.value}
                                                    </div>
                                                    <div className="text-xs font-bold text-slate-500 mt-0.5">
                                                        {st.label}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="space-y-1.5">
                                            <div className="text-xs font-black uppercase tracking-wider text-[#280063]">
                                                Key Highlights
                                            </div>
                                            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0">
                                                {(yr.highlights || []).map((hl, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                        <span>{hl}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="pt-1">
                                            <button
                                                type="button"
                                                onClick={() => setActiveExploreModal(yr)}
                                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-semibold text-sm transition-colors cursor-pointer"
                                            >
                                                <span>{yr.exploreLabel}</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Interactive Yearwise Archive Dropdown */}
                        {archivedYears.length > 0 && (
                            <div id="earlier-archive" className="space-y-6 scroll-mt-20">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-2xl border border-purple-200/60 px-6 py-4">
                                    <div>
                                        <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#280063]">
                                            <Calendar className="w-4 h-4 text-[#280063]" />
                                            <span>Earlier Sessions Yearwise Archive</span>
                                        </div>
                                        <p className="text-xs text-slate-600 mt-0.5 m-0">
                                            Select an archived JEE Main session year to inspect results in the same pattern.
                                        </p>
                                    </div>

                                    <div className="relative w-full sm:w-60 shrink-0">
                                        <select
                                            aria-label="Select archived JEE Main result year"
                                            value={selectedArchiveYear}
                                            onChange={(e) => setSelectedArchiveYear(e.target.value)}
                                            className="w-full appearance-none rounded-xl bg-[#E0DCFF] border border-purple-200/60 text-[#280063] font-bold text-xs sm:text-sm px-4 py-2.5 pr-9 focus:outline-none focus:ring-2 focus:ring-[#280063]/20 cursor-pointer"
                                        >
                                            {archivedYears.map((ay) => (
                                                <option key={ay.year} value={ay.year}>
                                                    JEE Main Result {ay.year}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown className="w-4 h-4 text-[#280063] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    </div>
                                </div>

                                {currentArchiveYearData && (
                                    <article
                                        id={`year-${currentArchiveYearData.year}`}
                                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-purple-200/55 p-6 sm:p-8 scroll-mt-20"
                                    >
                                        <div className="lg:col-span-5">
                                            <CompactResultMedia
                                                yr={currentArchiveYearData}
                                                aspectClass="aspect-[16/10] w-full object-cover"
                                                onZoom={setLightboxBanner}
                                            />
                                        </div>
                                        <div className="lg:col-span-7 space-y-4">
                                            <div className="flex flex-wrap items-center gap-2 text-xs">
                                                <span className="px-3 py-0.5 rounded-full bg-[#280063] text-white font-black">
                                                    Session {currentArchiveYearData.year}
                                                </span>
                                                <span className="px-3 py-0.5 rounded-full bg-[#E0DCFF] text-[#280063] font-bold">
                                                    {currentArchiveYearData.badge}
                                                </span>
                                            </div>

                                            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight m-0">
                                                {currentArchiveYearData.cardHeading}
                                            </h3>

                                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                                                {currentArchiveYearData.summary}
                                            </p>

                                            <div className="grid grid-cols-3 border-y border-purple-200/60 py-3 gap-3">
                                                {(currentArchiveYearData.stats || []).map((st, idx) => (
                                                    <div key={idx}>
                                                        <div className="text-sm sm:text-base font-black text-[#280063]">
                                                            {st.value}
                                                        </div>
                                                        <div className="text-xs font-bold text-slate-500 mt-0.5">
                                                            {st.label}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0">
                                                {(currentArchiveYearData.highlights || []).map((hl, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                        <span>{hl}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <div className="pt-1">
                                                <button
                                                    type="button"
                                                    onClick={() => setActiveExploreModal(currentArchiveYearData)}
                                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-semibold text-sm transition-colors cursor-pointer"
                                                >
                                                    <span>{currentArchiveYearData.exploreLabel}</span>
                                                    <ArrowRight className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 5. PERFORMANCE OVER THE YEARS (CapWise White Chart on #E0DCFF)            */}
                {/* ========================================================================= */}
                <PerformanceComparisonChart
                    chart={exam?.performanceChart}
                    examType="jee-main"
                />

                {/* ========================================================================= */}
                {/* 6. FREQUENTLY ASKED QUESTIONS (Exact Home Page PcpFaqSection Format)      */}
                {/* ========================================================================= */}
                <PcpFaqSection
                    items={exam?.faqs || null}
                    categories={exam?.faqCategories || null}
                    bgClass="bg-white"
                    title={
                        <>
                            JEE Main Results —{' '}
                            <span className="text-[#280063] underline decoration-[#280063]/40 decoration-4 underline-offset-4">
                                Frequently Asked Questions
                            </span>
                        </>
                    }
                    subtitle="Everything students and parents need to know about PCP Sikar’s JEE Main selections, top percentiles, CBT lab preparation, and result verification."
                />

                {/* ========================================================================= */}
                {/* 7. EXPLORE OTHER RESULT PORTALS                                           */}
                {/* ========================================================================= */}
                {otherFolders.length > 0 && (
                    <section id="other-result-archives" className="py-12 bg-white border-t border-purple-100/60">
                        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5">
                                Explore Other PCP Sikar <span className="text-[#280063]">Result Archives</span>
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {otherFolders.map((of) => (
                                    <Link
                                        key={of.id}
                                        href={`${basePath}${of.url}`}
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

                {/* ========================================================================= */}
                {/* 8. EXPLORE JEE COURSES AT PCP SIKAR (Admission CTA)                       */}
                {/* ========================================================================= */}
                <section id="explore-jee-courses" className="py-12 sm:py-16 bg-[#f8fafc] border-t border-purple-100/70">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-gradient-to-br from-[#280063] via-[#280063] to-[#280063] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
                            <div className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#280063]/30 blur-3xl" />
                            <div className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#FFCC00]/15 blur-3xl" />

                            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                                <div className="max-w-2xl space-y-2.5">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FFCC00] text-xs font-black uppercase tracking-wider">
                                        Admissions Open 2026–27
                                    </span>
                                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight m-0">
                                        Explore JEE Courses at PCP Sikar
                                    </h2>
                                    <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed m-0">
                                        Join Class XI–XII Integrated Foundation, Target Dropper, or Super-50 residential batches with 500+ NTA CBT labs and 12-hour daily IITian faculty doubt counters.
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 shrink-0">
                                    <Link
                                        href={`${basePath}/courses/iit-jee`}
                                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFCC00] hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Explore IIT-JEE Courses</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                    <Link
                                        href={`${basePath}/contact`}
                                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-colors no-underline"
                                    >
                                        <span>Book Campus Counseling</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <BlogFooter />

            <TopperStoryModal ranker={activeRankerModal} onClose={() => setActiveRankerModal(null)} />
            <ExploreSessionModal
                session={activeExploreModal}
                onClose={() => setActiveExploreModal(null)}
                onZoom={setLightboxBanner}
                onSelectRanker={setActiveRankerModal}
            />
            <ImageLightboxModal banner={lightboxBanner} onClose={() => setLightboxBanner(null)} />
        </div>
    );
}
