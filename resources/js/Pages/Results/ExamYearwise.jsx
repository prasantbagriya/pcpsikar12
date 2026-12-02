// @ts-nocheck
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Calendar,
    CheckCircle2,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Plus,
    Search,
    ShieldCheck,
    Sparkles,
    Trophy,
    X,
    ZoomIn,
} from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';
import {
    ImageLightboxModal,
    TopperStoryModal,
} from './ResultComponents';
import PerformanceComparisonChart from './PerformanceComparisonChart';
import TopperConstellationSection from './TopperConstellationSection';
import QuorumStickySection from './QuorumStickySection';

const DEFAULT_ADVANCED_TOPPERS = [
    {
        name: 'Vivek Gupta',
        rank: 'AIR 225',
        tag: 'Sikar Topper',
        college: 'IIT Bombay',
        year: '2025',
        image: '/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg',
        quote: 'Teachers stay permanently on campus and sit 1-on-1 from 8 AM to 8 PM. Multi-concept Irodov sessions made securing AIR 225 achievable.',
    },
    {
        name: 'Navdeep Mann',
        rank: 'AIR 469',
        tag: 'With Class XII',
        college: 'IIT Delhi',
        year: '2026',
        image: '/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg',
        quote: 'Consistent resident IITian mentorship and full-length CBT labs turned Class XII preparation into Sikar’s top percentile and IIT Delhi rank.',
    },
    {
        name: 'Braj Kishor Meena',
        rank: 'AIR 677',
        tag: 'With Class XII',
        college: 'IIT Roorkee',
        year: '2026',
        image: '/uploads/pcp/theme_toppers/braj_kishor_air677.jpg',
        quote: 'Early syllabus completion before January Session-1 gave four full months for multi-concept advanced revision tests.',
    },
    {
        name: 'Vikas Dhakharwal',
        rank: 'AIR 779',
        tag: 'With Class XII',
        college: 'IIT Kanpur',
        year: '2026',
        image: '/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg',
        quote: 'Weekly Sunday mock audits and error notebooks eliminated silly calculation traps across Session-1 and JEE Advanced.',
    },
    {
        name: 'Mahendra Kala',
        rank: 'AIR 1096',
        tag: 'Super-50 Batch',
        college: 'Premier IIT',
        year: '2025',
        image: '/uploads/pcp/jee_main_toppers/nikhil.png',
        quote: 'Supervised evening study hours and immediate concept resolution helped maintain accuracy in JEE Advanced.',
    },
    {
        name: 'Neeraj Kumawat',
        rank: 'AIR 1148',
        tag: 'Super-50 Batch',
        college: 'Premier IIT',
        year: '2025',
        image: '/uploads/pcp/jee_main_toppers/rahul.png',
        quote: 'Structured DPPs and advanced problem marathons calibrated exam speed and confidence under pressure.',
    },
];

const DEFAULT_NEET_TOPPERS = [
    {
        name: 'Devesh Joshi',
        rank: 'AIR 1 (720/720)',
        tag: 'Historic Record',
        college: 'AIIMS New Delhi',
        year: '2024',
        image: '/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg',
        quote: 'Sikar coaching history’s first regular classroom AIR 1 with 720/720—built on structured daily NCERT revision and residential doubt counters.',
    },
    {
        name: 'Saurabh Agarwal',
        rank: 'AIR 87',
        tag: 'With Class XII',
        college: 'AIIMS New Delhi',
        year: '2026',
        image: '/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg',
        quote: 'Line-by-line NCERT Bio prep and 12-hour doctor doubt counters gave me the accuracy to secure AIR 87.',
    },
    {
        name: 'Aman Nehra',
        rank: 'AIR 240',
        tag: '695/720 Marks',
        college: 'SMS Medical College, Jaipur',
        year: '2025',
        image: '/uploads/pcp/theme_toppers/devesh_joshi.jpg',
        quote: 'Supervised hostel schedules and continuous doubt solving helped me achieve 695/720.',
    },
    {
        name: 'Priya Sharma',
        rank: 'AIR 312',
        tag: '690/720 Marks',
        college: 'AIIMS Jodhpur',
        year: '2024',
        image: '/uploads/pcp/theme_toppers/saurabh_agarwal.jpg',
        quote: 'Weekly 720-mark NTA pattern OMR tests with rapid error diagnostics built my exam temperament.',
    },
    {
        name: 'Mohit Saini',
        rank: 'AIR 480',
        tag: 'Govt Medical College',
        college: 'Top Medical College',
        year: '2025',
        image: '/uploads/pcp/jee_main_toppers/vikas.png',
        quote: 'Daily NCERT tests and personal error notebooks eliminated negative marking.',
    },
    {
        name: 'Rohitash Kumar',
        rank: 'AIR 512',
        tag: 'Govt Medical College',
        college: 'Top Medical College',
        year: '2025',
        image: '/uploads/pcp/jee_main_toppers/navdeep.png',
        quote: 'Uncompromising classroom discipline and doctor faculty guidance led to a government MBBS seat.',
    },
];

/**
 * Clean CapWise-inspired soft-rounded media viewer with slide controls & lightbox zoom.
 */
function CompactResultMedia({ yr, aspectClass = 'h-auto w-full', onZoom }) {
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
            <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#280063]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#280063]" />
                    <span>{hasMultiple ? '2026 Result Slides' : `Session ${yr.year} Record`}</span>
                </span>

                <div className="flex items-center gap-1.5">
                    {hasMultiple && (
                        <>
                            <button
                                type="button"
                                onClick={() => setActiveSlide((i) => (i - 1 + slides.length) % slides.length)}
                                aria-label="Previous slide"
                                className="w-6 h-6 rounded-full bg-white hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-semibold text-[#280063] tabular-nums px-0.5">
                                Slide {activeSlide + 1} / {slides.length}
                            </span>
                            <button
                                type="button"
                                onClick={() => setActiveSlide((i) => (i + 1) % slides.length)}
                                aria-label="Next slide"
                                className="w-6 h-6 rounded-full bg-white hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                        </>
                    )}
                    <button
                        type="button"
                        onClick={() => onZoom({ src: current.image, title: `${yr.cardHeading || yr.title} — ${current.caption}` })}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white hover:bg-[#280063] hover:text-white text-[#280063] text-xs font-semibold transition-colors cursor-pointer"
                    >
                        <ZoomIn className="w-3 h-3" />
                        <span>Zoom</span>
                    </button>
                </div>
            </div>

            <div
                onClick={() => onZoom({ src: current.image, title: `${yr.cardHeading || yr.title} — ${current.caption}` })}
                className="rounded-xl overflow-hidden bg-white cursor-zoom-in group"
            >
                <img
                    src={current.image}
                    alt={current.caption || yr.title}
                    className={`${aspectClass} object-contain block group-hover:scale-[1.015] transition-transform duration-500`}
                    loading="lazy"
                />
            </div>

            <div className="flex items-center justify-between gap-2 text-xs text-slate-600 font-medium">
                <span className="truncate">{current.caption}</span>
                {hasMultiple && (
                    <div className="flex items-center gap-1 shrink-0">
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
        </div>
    );
}

/**
 * Interactive Session Breakdown Modal opened by Explore button.
 */
function ExploreSessionModal({ session, onClose, onZoom, onSelectRanker }) {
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
                    {session.driver && (
                        <p className="text-xs text-purple-200 font-normal mt-1">{session.driver}</p>
                    )}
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
                        <div className="pt-2 border-t border-purple-100">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#280063] mb-3">
                                Verified Session Rankers
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {session.rankers.map((rk, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => {
                                            onClose();
                                            onSelectRanker && onSelectRanker({ ...rk, year: session.year });
                                        }}
                                        className="text-left p-3 rounded-xl bg-purple-50/60 hover:bg-purple-100/80 transition-colors flex items-center justify-between border border-purple-100 cursor-pointer"
                                    >
                                        <div className="min-w-0 pr-2">
                                            <div className="font-bold text-slate-900 text-xs sm:text-sm truncate">{rk.name}</div>
                                            <div className="text-xs text-slate-600">{rk.rank} • {rk.college}</div>
                                        </div>
                                        <ArrowRight className="w-3.5 h-3.5 text-[#280063] shrink-0" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function ExamYearwise({ exam, folders = [], authenticityPillars = [], meta }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    const years = exam?.years || [];
    const featured2026 = years.find((y) => y.year === '2026') || years[0];
    const archivedYears = years.filter((y) => y.year !== '2026');

    const defaultList = exam?.slug === 'neet' ? DEFAULT_NEET_TOPPERS : DEFAULT_ADVANCED_TOPPERS;

    // Build rich single-topper showcase list merging controller data + verified quotes
    const rawRankers = years.flatMap((y) =>
        (y.rankers || []).filter((r) => r.name).map((r) => ({
            ...r,
            year: y.year,
            examLabel: exam?.shortTitle || r.tag,
            score: r.rank,
            classroomMode: r.tag,
            image: r.image || defaultList.find((d) => d.name === r.name)?.image || '/uploads/pcp/jee_main_toppers/vivek.png',
            quote: r.quote || defaultList.find((d) => d.name === r.name)?.quote || defaultList[0].quote,
        }))
    );

    const topperRoster = rawRankers.length >= 6 ? rawRankers.slice(0, 6) : defaultList;

    const [selectedArchiveYear, setSelectedArchiveYear] = useState(archivedYears[0]?.year || '2025');
    const [lightboxBanner, setLightboxBanner] = useState(null);
    const [activeRankerModal, setActiveRankerModal] = useState(null);
    const [activeExploreModal, setActiveExploreModal] = useState(null);

    const currentArchiveYearData = archivedYears.find((y) => y.year === selectedArchiveYear) || archivedYears[0] || null;
    const otherFolders = folders.filter((f) => f.id !== exam?.slug);

    const fiveMilestones = useMemo(() => {
        const examName = exam?.shortTitle || exam?.heading || 'PCP Sikar';
        const yearCards = (exam?.years || []).slice(0, 4).map((y, idx) => ({
            category: `${examName} • Session ${y.year}`,
            indexLabel: `0${idx + 1} / ${y.year}`,
            title: y.cardHeading || y.title,
            summary: y.summary,
            metric: y.stats?.[0]?.value || y.year,
            metricLabel: y.stats?.[0]?.label || `Session ${y.year} highlight`,
            linkLabel: `View ${y.year} Result`,
            onAction: () => {
                if (y.year === featured2026?.year) {
                    const el = document.getElementById(`year-${y.year}`);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    setSelectedArchiveYear(y.year);
                    setTimeout(() => {
                        const el = document.getElementById('earlier-archive');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 60);
                }
            },
            image: y.banner || exam?.bannerImage,
            imageAlt: y.cardHeading || y.title,
            isPoster: true,
        }));

        const allYearsSummary = {
            category: `${examName} • Multi-Year Consistency`,
            indexLabel: `0${yearCards.length + 1} / 2023–26`,
            title:
                exam?.slug === 'neet'
                    ? '10,000+ Future Doctors Produced Across Classroom Cycles'
                    : 'Consistent Multi-Year IIT Selection Ratio & Top Ranks',
            summary:
                exam?.description ||
                'Four consecutive cycles of verified regular-classroom selections audited directly from Sikar & Jaipur campuses.',
            metric: exam?.metrics?.[0]?.value || '2023–26',
            metricLabel: exam?.metrics?.[0]?.label || 'cumulative verified classroom record',
            linkLabel: 'Compare Year-Wise Chart',
            linkHref: '#performance-chart',
            image: exam?.bannerImage || '/uploads/pcp/NEET2024.jpg',
            imageAlt: `${examName} Multi-Year Legacy`,
            isPoster: true,
        };

        return [...yearCards, allYearsSummary].slice(0, 5);
    }, [exam, featured2026]);

    return (
        <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-purple-800 selection:text-white">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-grow">
                {/* ========================================================================= */}
                {/* 1. CLEAN SPLIT HERO WITH 3D EXCELLENCE ARTWORK & LAYERED FRAME            */}
                {/* ========================================================================= */}
                <section
                    id="exam-hero"
                    style={{
                        backgroundColor: '#ffffff',
                        backgroundImage:
                            'radial-gradient(ellipse 68% 74% at 80% 34%, rgba(124, 58, 237, 0.14) 0%, rgba(167, 139, 250, 0.08) 46%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #E0DCFF 72%, #ffffff 100%)',
                    }}
                    className="relative bg-white pt-6 pb-8 lg:pt-8 lg:pb-11 border-b border-purple-100/80 overflow-hidden"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                            {/* Left High-Impact Editorial Column */}
                            <div className="lg:col-span-6 space-y-4">
                                {exam?.eyebrow && (
                                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-bold uppercase tracking-wider shadow-sm">
                                        <Sparkles className="w-3.5 h-3.5 text-[#280063]" />
                                        <span>{exam?.eyebrow}</span>
                                    </div>
                                )}

                                <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-slate-900 tracking-normal leading-[1.12] m-0">
                                    {exam?.heading}{' '}
                                    <span className="text-[#280063] underline decoration-[#280063]/35 underline-offset-8 inline-block">
                                        {exam?.headingAccent}
                                    </span>
                                </h1>

                                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal max-w-xl m-0">
                                    {exam?.description}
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

                                {exam?.methodologyPoints && (
                                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0 pt-0.5">
                                        {exam.methodologyPoints.map((pt, idx) => (
                                            <li key={idx} className="flex items-start gap-2 font-medium">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                <span>{pt}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {/* Compact Proof Micro-KPIs */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-1">
                                    {(exam?.metrics || []).map((metric, idx) => (
                                        <div key={idx} className="bg-white rounded-xl p-2.5 sm:p-3 border border-purple-200/75 shadow-sm">
                                            <div className="text-base sm:text-lg font-black text-[#280063] tracking-tight leading-tight">
                                                {metric.value}
                                            </div>
                                            <div className="text-xs font-bold text-slate-900 mt-0.5 leading-snug">
                                                {metric.label}
                                            </div>
                                            <div className="text-xs text-slate-500 mt-0.5 leading-tight">
                                                {metric.sub}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Compact Creative Stage: Clean Layered Tilted Frame & Bespoke 3D Trophy Visual */}
                            <div className="lg:col-span-6 relative">
                                <div
                                    className="hidden sm:block absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-[#280063]/15 via-purple-300/30 to-white/60 -rotate-[2deg] pointer-events-none"
                                    aria-hidden="true"
                                />

                                <div className="relative h-[300px] sm:h-[330px] lg:h-[360px] rounded-3xl overflow-hidden bg-[#E0DCFF] border border-purple-200/80 shadow-[0_22px_50px_-14px_rgba(46,8,84,0.20)]">
                                    <img
                                        src={exam?.heroImage || (exam?.slug === 'jee-advanced' ? '/uploads/pcp/jee_advanced_hero_excellence.jpg' : exam?.bannerImage)}
                                        alt={exam?.pageTitle}
                                        className="w-full h-full object-cover object-center block"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 2. CAPWISE SINGLE TOPPER PORTRAIT CONSTELLATION WITH RTL SCROLL           */}
                {/* ========================================================================= */}
                <TopperConstellationSection
                    topperRoster={topperRoster}
                    description={
                        exam?.slug === 'neet'
                            ? 'Classroom medical champions securing All-India Ranks into AIIMS New Delhi and premier government medical institutions—isolated cleanly without studio box frames.'
                            : 'Classroom scholars securing top All-India Ranks into IIT Bombay, IIT Delhi, IIT Roorkee and IIT Kanpur—isolated cleanly without studio box frames. Click any circular portrait to inspect their complete rank journey.'
                    }
                    plusLabel={exam?.slug === 'neet' ? '1,150+' : '350+'}
                    plusTitle="View all verified annual records"
                    onSelectTopper={setActiveRankerModal}
                    borderBottom
                />

                {/* ========================================================================= */}
                {/* 2B. STICKY STACKING MILESTONES ("Five milestones, start to finish.")      */}
                {/* ========================================================================= */}
                <QuorumStickySection
                    id="five-milestones"
                    eyebrow={`${exam?.shortTitle || exam?.heading} • Verified Trajectory`}
                    heading="Five milestones, start to finish."
                    subtitle="Each milestone reflects an entire academic cycle delivered from first syllabus lecture to final rank card—audited exclusively from regular Sikar classrooms."
                    ctaLabel="Jump to Year-Wise Highlights"
                    ctaHref="#yearwise-highlights"
                    bgClass="bg-slate-50"
                    items={fiveMilestones}
                    onZoom={setLightboxBanner}
                />

                {/* ========================================================================= */}
                {/* 3. YEAR-WISE RESULT HIGHLIGHTS (Latest Featured 2026 + Archive Dropdown)  */}
                {/* ========================================================================= */}
                <section id="yearwise-highlights" className="py-14 sm:py-20 bg-[#E0DCFF] scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-purple-200/60">
                            <div>
                                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-slate-900 tracking-tight m-0">
                                    Year-Wise <span className="text-[#280063]">{exam?.shortTitle || exam?.heading} Highlights</span>
                                </h2>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-600 max-w-md m-0">
                                Verified records for Session 2026—plus interactive archive selector for earlier sessions.
                            </p>
                        </div>

                        {/* 2026 Featured Row — Hairline Split Architecture with Home Typography */}
                        {featured2026 && (
                            <article id="year-2026" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-20 pb-12 border-b border-purple-200/60">
                                {/* Left Meta & KPI Column */}
                                <div className="lg:col-span-2 space-y-4">
                                    <div>
                                        <span className="inline-block px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black">
                                            Session {featured2026.year}
                                        </span>
                                        <div className="text-xs text-slate-500 font-bold mt-2">
                                            {featured2026.badge}
                                        </div>
                                    </div>

                                    <div className="border-t border-purple-200/60 divide-y divide-purple-200/50">
                                        {(featured2026.stats || []).map((st, idx) => (
                                            <div key={idx} className="py-2.5 flex lg:flex-col justify-between">
                                                <div className="text-lg sm:text-xl font-black text-[#280063] tabular-nums">{st.value}</div>
                                                <div className="text-xs font-bold text-slate-500">{st.label}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Middle Editorial Narrative & Key Highlights */}
                                <div className="lg:col-span-5 space-y-4">
                                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug m-0">
                                        {featured2026.cardHeading || featured2026.title}
                                    </h3>
                                    <p className="text-sm text-slate-600 leading-relaxed m-0">
                                        {featured2026.summary}
                                    </p>

                                    <ul className="space-y-2 text-xs sm:text-sm text-slate-700 list-none p-0 m-0 pt-1">
                                        {(featured2026.highlights || []).map((hl, idx) => (
                                            <li key={idx} className="flex items-start gap-2">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                <span>{hl}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setActiveExploreModal(featured2026)}
                                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-semibold text-sm transition-colors cursor-pointer"
                                        >
                                            <span>Explore {exam?.shortTitle || 'Exam'} Result {featured2026.year}</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Right Interactive Visual Showcase */}
                                <div className="lg:col-span-5">
                                    <CompactResultMedia yr={featured2026} onZoom={setLightboxBanner} />
                                </div>
                            </article>
                        )}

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
                                            Select an archived session year to inspect results in the same structured pattern.
                                        </p>
                                    </div>

                                    <div className="relative w-full sm:w-64 shrink-0">
                                        <select
                                            aria-label={`Select archived ${exam?.shortTitle || 'exam'} result year`}
                                            value={selectedArchiveYear}
                                            onChange={(e) => setSelectedArchiveYear(e.target.value)}
                                            className="w-full appearance-none rounded-xl bg-[#E0DCFF] border border-purple-200/60 text-[#280063] font-bold text-xs sm:text-sm px-4 py-2.5 pr-9 focus:outline-none focus:ring-2 focus:ring-[#280063]/20 cursor-pointer"
                                        >
                                            {archivedYears.map((ay) => (
                                                <option key={ay.year} value={ay.year}>
                                                    {exam?.shortTitle || 'Result'} {ay.year}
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
                                                {currentArchiveYearData.cardHeading || currentArchiveYearData.title}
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
                                                    <span>Explore {exam?.shortTitle || 'Result'} {currentArchiveYearData.year}</span>
                                                    <ArrowRight className="w-4 h-4" />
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
                {/* 4. PERFORMANCE OVER THE YEARS (Multi-Year Trajectory • 2023 – 2026)      */}
                {/* ========================================================================= */}
                <PerformanceComparisonChart
                    chart={exam?.performanceChart}
                    examType={exam?.slug || 'jee-advanced'}
                />

                {/* ========================================================================= */}
                {/* 5. EXPLORE OTHER RESULT PORTALS                                           */}
                {/* ========================================================================= */}
                {otherFolders.length > 0 && (
                    <section className="py-12 bg-white border-t border-purple-100/60">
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
