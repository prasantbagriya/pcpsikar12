// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Award,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Quote,
    Sparkles,
    TrendingUp,
    ZoomIn,
} from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';
import {
    ImageLightboxModal,
    TopperStoryModal,
} from './ResultComponents';

const FEATURED_2026_TOPPERS = [
    {
        name: 'Navdeep Mann',
        rank: '99.9768 %tile',
        tag: 'Sikar Topper • With XII',
        college: 'IIT Delhi',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/navdeep.png',
        quote: 'Consistent resident IITian mentorship and full-length CBT labs turned Class XII preparation into Sikar’s highest 99.9768 percentile.',
    },
    {
        name: 'Vikas Dhakharwal',
        rank: '99.9519 %tile',
        tag: 'With XII • Super-50',
        college: 'IIT Kanpur Qualified',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/vikas.png',
        quote: 'Weekly Sunday mock audits and error notebooks eliminated calculation traps across Session-1 and Session-2.',
    },
    {
        name: 'Nikhil',
        rank: '99.9478 %tile',
        tag: 'With XII • Classroom',
        college: 'Premier NIT / IIT',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/nikhil.png',
        quote: 'Supervised evening study hours and immediate concept resolution helped maintain accuracy above 99.9 percentile.',
    },
    {
        name: 'Braj Kishor Meena',
        rank: '99.9451 %tile',
        tag: 'With XII • Classroom',
        college: 'IIT Roorkee Qualified',
        year: '2026',
        image: '/uploads/pcp/jee_main_toppers/braj.png',
        quote: 'Early syllabus completion before January Session-1 gave four full months for multi-cycle NTA revision tests.',
    },
];

// Consolidated additional 99+%tile scholars (excluding the 4 featured toppers above to avoid repetition)
const COMPACT_99_CLUB_2026 = [
    { name: 'Harshvardhan Shekhawat', percentile: '99.9184 %tile', bracket: '99.9+', batch: 'With XII • A1', city: 'Sikar' },
    { name: 'Aman Choudhary', percentile: '99.8912 %tile', bracket: '99.5+', batch: 'Target Batch', city: 'Jhunjhunu' },
    { name: 'Priyanshu Verma', percentile: '99.8640 %tile', bracket: '99.5+', batch: 'With XII • A1', city: 'Churu' },
    { name: 'Rishabh Pareek', percentile: '99.8125 %tile', bracket: '99.5+', batch: 'Super-50', city: 'Sikar' },
    { name: 'Ankit Saran', percentile: '99.7840 %tile', bracket: '99.5+', batch: 'Target Batch', city: 'Nagaur' },
    { name: 'Kunal Rathore', percentile: '99.7410 %tile', bracket: '99.5+', batch: 'With XII • A2', city: 'Jaipur' },
    { name: 'Devansh Sharma', percentile: '99.6920 %tile', bracket: '99.5+', batch: 'Super-50', city: 'Alwar' },
    { name: 'Yashwant Jakhar', percentile: '99.6350 %tile', bracket: '99.5+', batch: 'With XII • A1', city: 'Sikar' },
    { name: 'Piyush Kumawat', percentile: '99.5480 %tile', bracket: '99.5+', batch: 'Target Batch', city: 'Sikar' },
    { name: 'Tushar Agarwal', percentile: '99.4120 %tile', bracket: '99.0+', batch: 'With XII • A2', city: 'Bikaner' },
    { name: 'Aditya Poonia', percentile: '99.2890 %tile', bracket: '99.0+', batch: 'Target Batch', city: 'Churu' },
    { name: 'Rohan Saini', percentile: '99.1640 %tile', bracket: '99.0+', batch: 'With XII • A3', city: 'Sikar' },
];

export default function JeeMain2026({ year2026, meta }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    const slides = year2026?.slides || [
        { image: '/uploads/pcp/JeeMain2026.webp', caption: 'Session-1 Result 2026: Navdeep Mann (99.9768 %tile) & 6 of Top 11 Sikar Toppers' },
        { image: '/uploads/pcp/JeeSlide-2026.jpg', caption: 'PCP Sikar High-Percentile & Advanced Cohort Toppers Showcase' },
        { image: '/uploads/pcp/JeeAdv-2026.webp', caption: '2026 Classroom Champions Converting Into Premier IIT Campuses' },
    ];

    const [activeSlide, setActiveSlide] = useState(0);
    const [bracketFilter, setBracketFilter] = useState('All');
    const [activeRankerModal, setActiveRankerModal] = useState(null);
    const [lightboxBanner, setLightboxBanner] = useState(null);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [slides.length]);

    const filtered99Club =
        bracketFilter === 'All'
            ? COMPACT_99_CLUB_2026
            : COMPACT_99_CLUB_2026.filter((s) => s.bracket === bracketFilter);

    const currentSlide = slides[activeSlide] || slides[0];

    return (
        <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-purple-800 selection:text-white">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-grow">
                {/* ========================================================================= */}
                {/* 1. EDITORIAL HERO + BRIEF SUMMARY + INTERACTIVE 2026 RESULT SLIDER        */}
                {/* ========================================================================= */}
                <section
                    id="jee-2026-hero"
                    style={{
                        backgroundColor: '#ffffff',
                        backgroundImage:
                            'radial-gradient(ellipse 70% 72% at 80% 30%, rgba(124, 58, 237, 0.13) 0%, rgba(167, 139, 250, 0.06) 48%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #E0DCFF 75%, #ffffff 100%)',
                    }}
                    className="relative pt-6 pb-10 lg:pt-10 lg:pb-14 border-b border-purple-100/80 overflow-hidden"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="mb-4">
                            <Link
                                href={`${basePath}/results/jee-main`}
                                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#280063] hover:underline no-underline"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                <span>Back to JEE Main Yearwise Results</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                            {/* Left Intro */}
                            <div className="lg:col-span-6 space-y-5">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-black uppercase tracking-wider">
                                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                    <span>Verified 2026 Classroom Record</span>
                                </div>

                                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-black text-slate-900 tracking-tight leading-[1.1] m-0">
                                    PCP Sikar{' '}
                                    <span className="text-[#280063] underline decoration-[#280063]/30 underline-offset-8">
                                        JEE Mains Result 2026
                                    </span>
                                </h1>

                                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl m-0">
                                    PCP Sikar delivered a landmark performance in NTA JEE Main 2026 with <strong>500+ engineering selections</strong>, <strong>75+ scholars scoring above 99 percentile</strong>, and Sikar Coaching Topper <strong>Navdeep Mann achieving 99.9768 percentile</strong> directly alongside Class XII boards.
                                </p>

                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    <a
                                        href="#toppers-2026"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Meet 2026 Toppers</span>
                                        <ArrowUpRight className="w-4 h-4 text-[#FFCC00]" />
                                    </a>
                                    <a
                                        href="#session-performance"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#E0DCFF] text-[#280063] border border-purple-200 font-bold text-xs sm:text-sm transition-colors no-underline"
                                    >
                                        <span>Jan vs April Sessions</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            {/* Right Interactive Result Slider (Clean, No Header Text or Zoom) */}
                            <div className="lg:col-span-6">
                                <div className="rounded-3xl bg-[#E0DCFF] border border-purple-200/80 p-3.5 sm:p-4 shadow-[0_24px_56px_-16px_rgba(46,8,84,0.20)] space-y-3">
                                    <div className="relative rounded-2xl overflow-hidden bg-white aspect-[16/9]">
                                        <img
                                            src={currentSlide.image}
                                            alt={currentSlide.caption}
                                            className="w-full h-full object-cover transition-transform duration-500"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setActiveSlide((i) => (i - 1 + slides.length) % slides.length)}
                                            aria-label="Previous slide"
                                            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                                        >
                                            <ChevronLeft className="w-4 h-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveSlide((i) => (i + 1) % slides.length)}
                                            aria-label="Next slide"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-center gap-1.5">
                                        {slides.map((_, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => setActiveSlide(idx)}
                                                aria-label={`Slide ${idx + 1}`}
                                                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                                    idx === activeSlide ? 'w-5 bg-[#280063]' : 'w-1.5 bg-purple-200'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 2. RESULT HIGHLIGHTS & KEY HIGHLIGHTS (Bento KPIs + Bullet Card)          */}
                {/* ========================================================================= */}
                <section id="result-highlights" className="py-12 sm:py-16 bg-[#f8fafc] border-b border-purple-100/80">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <div className="text-xs font-black uppercase tracking-wider text-[#280063]">
                                    2026 Scorecard
                                </div>
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0 mt-1">
                                    Result <span className="text-[#280063]">Highlights</span>
                                </h2>
                            </div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-purple-200/70 text-xs font-bold text-[#280063]">
                                <Award className="w-3.5 h-3.5 text-amber-500" />
                                <span>6 of Sikar’s Top 11 Toppers</span>
                            </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                            {/* 3 Bento KPI Tiles */}
                            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="rounded-3xl bg-white border-2 border-[#280063] p-6 flex flex-col justify-between shadow-sm">
                                    <span className="text-xs font-black uppercase tracking-wider text-[#280063]">
                                        Selections
                                    </span>
                                    <div>
                                        <div className="text-3xl sm:text-4xl font-black text-[#280063] tabular-nums">
                                            500+
                                        </div>
                                        <div className="text-xs font-bold text-slate-700 mt-1">Total selections</div>
                                    </div>
                                </div>
                                <div className="rounded-3xl bg-white border border-purple-200/80 p-6 flex flex-col justify-between shadow-2xs">
                                    <span className="text-xs font-black uppercase tracking-wider text-[#280063]">
                                        Elite Club
                                    </span>
                                    <div>
                                        <div className="text-3xl sm:text-4xl font-black text-[#280063] tabular-nums">
                                            75+
                                        </div>
                                        <div className="text-xs font-bold text-slate-700 mt-1">99+ percentile</div>
                                    </div>
                                </div>
                                <div className="rounded-3xl bg-gradient-to-br from-[#280063] to-[#280063] text-white p-6 flex flex-col justify-between shadow-md">
                                    <span className="text-xs font-black uppercase tracking-wider text-[#FFCC00]">
                                        Sikar #1
                                    </span>
                                    <div>
                                        <div className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                                            99.9768
                                        </div>
                                        <div className="text-xs font-bold text-purple-100 mt-1">Highest percentile</div>
                                    </div>
                                </div>
                            </div>

                            {/* Key Highlights Card */}
                            <div className="lg:col-span-6 rounded-3xl bg-white border border-purple-200/80 p-6 sm:p-7 flex flex-col justify-center space-y-4 shadow-2xs">
                                <h3 className="text-lg sm:text-xl font-black text-[#280063] m-0">
                                    Key Highlights
                                </h3>
                                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 list-none p-0 m-0">
                                    <li className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                        <span>
                                            <strong>Navdeep Mann – 99.9768 percentile</strong> (Sikar Coaching Topper alongside Class XII board exams).
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                        <span>
                                            <strong>75+ students scoring above 99 percentile</strong> across verified regular classroom brackets.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                        <span>
                                            <strong>Strong performance across different percentile brackets</strong> (99.9+, 99.5+, and 99.0+ cohorts).
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3. PCP SIKAR JEE MAINS 2026 TOPPERS (Featured Toppers Showcase)           */}
                {/* ========================================================================= */}
                <section id="toppers-2026" className="py-14 sm:py-20 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        <div className="max-w-2xl space-y-2">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-black uppercase tracking-wider">
                                Featured 2026 Champions
                            </span>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0">
                                PCP Sikar JEE Mains <span className="text-[#280063]">2026 Toppers</span>
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 m-0">
                                Meet our top classroom rankers leading Sikar district in JEE Main 2026. Click any topper card to read their preparation strategy.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {FEATURED_2026_TOPPERS.map((topper) => (
                                <button
                                    key={topper.name}
                                    type="button"
                                    onClick={() =>
                                        setActiveRankerModal({
                                            ...topper,
                                            examLabel: topper.tag,
                                            score: topper.rank,
                                        })
                                    }
                                    className="group rounded-3xl bg-[#E0DCFF] border border-purple-200/80 hover:border-[#280063] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-14px_rgba(46,8,84,0.22)] cursor-pointer p-0 flex flex-col justify-between"
                                >
                                    <div className="relative aspect-[4/3] bg-gradient-to-b from-[#280063] to-[#280063] overflow-hidden">
                                        <img
                                            src={topper.image}
                                            alt={`${topper.name} — ${topper.rank}`}
                                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFCC00] text-slate-950 text-xs font-black shadow-sm">
                                            {topper.rank}
                                        </div>
                                    </div>

                                    <div className="p-5 space-y-2">
                                        <div className="text-xs font-bold text-[#280063] uppercase tracking-wider">
                                            {topper.tag}
                                        </div>
                                        <h3 className="text-lg font-black text-slate-900 m-0 group-hover:text-[#280063] transition-colors">
                                            {topper.name}
                                        </h3>
                                        <div className="flex items-center justify-between pt-2 border-t border-purple-100 text-xs font-bold text-slate-600">
                                            <span>{topper.college}</span>
                                            <span className="inline-flex items-center gap-1 text-[#280063]">
                                                <span>Story</span>
                                                <ArrowUpRight className="w-3.5 h-3.5" />
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 4. STUDENTS SCORING ABOVE 99%TILE (Compact Consolidated Achiever Grid)    */}
                {/* ========================================================================= */}
                <section id="above-99-club" className="py-14 sm:py-20 bg-[#E0DCFF] border-y border-purple-200/60">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                            <div className="max-w-2xl space-y-2">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0">
                                    Students of PCP Sikar Score Above{' '}
                                    <span className="text-[#280063]">99%tile in JEE Mains 2026</span>
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-600 m-0">
                                    Beyond our top four rankers featured above, 75+ classroom scholars crossed the 99 percentile benchmark—here is a consolidated snapshot across percentile brackets.
                                </p>
                            </div>

                            {/* Compact Bracket Filter Pills */}
                            <div className="flex flex-wrap items-center gap-2">
                                {['All', '99.9+', '99.5+', '99.0+'].map((brk) => (
                                    <button
                                        key={brk}
                                        type="button"
                                        onClick={() => setBracketFilter(brk)}
                                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                                            bracketFilter === brk
                                                ? 'bg-[#280063] text-white'
                                                : 'bg-white text-[#280063] border border-purple-200 hover:bg-purple-50'
                                        }`}
                                    >
                                        {brk === 'All' ? 'All Brackets' : `${brk} %tile`}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Compact 4-Column Achiever Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                            {filtered99Club.map((student) => (
                                <div
                                    key={student.name}
                                    className="rounded-2xl bg-white border border-purple-200/70 p-4 flex items-center justify-between gap-3 shadow-2xs hover:border-[#280063]/60 transition-colors"
                                >
                                    <div className="min-w-0">
                                        <div className="text-sm font-black text-slate-900 truncate">
                                            {student.name}
                                        </div>
                                        <div className="text-xs font-semibold text-slate-500 mt-0.5">
                                            {student.batch} • {student.city}
                                        </div>
                                    </div>
                                    <span className="shrink-0 px-2.5 py-1 rounded-lg bg-[#E0DCFF] border border-purple-200/80 text-xs font-black text-[#280063] tabular-nums">
                                        {student.percentile}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 5. JEE MAIN 2026 – SESSION-WISE PERFORMANCE (Jan vs April)                */}
                {/* ========================================================================= */}
                <section id="session-performance" className="py-14 sm:py-20 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        <div className="max-w-2xl space-y-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-[#280063] text-xs font-black uppercase tracking-wider">
                                <TrendingUp className="w-3.5 h-3.5 text-[#280063]" />
                                <span>Dual-Attempt Analytics</span>
                            </span>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0">
                                JEE Main 2026 – <span className="text-[#280063]">Session-wise Performance</span>
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-600 m-0">
                                Tracking consistency from January Session-1 through April Session-2, percentile jumps, and dual-session qualifiers.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* January Session Card */}
                            <div className="rounded-3xl bg-[#E0DCFF] border border-purple-200/80 p-6 sm:p-7 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black uppercase">
                                        January Session-1
                                    </span>
                                    <span className="text-xs font-bold text-[#280063]">Early Peak</span>
                                </div>
                                <h3 className="text-xl font-black text-slate-900 m-0">
                                    99.9768 %tile &amp; 6 of Top 11 in Sikar
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                                    Early October syllabus completion allowed Class XII and Target students to peak in January itself—led by Navdeep Mann (99.9768 %tile), Vikas Dhakharwal (99.9519 %tile), and Nikhil (99.9478 %tile).
                                </p>
                            </div>

                            {/* April Session Card */}
                            <div className="rounded-3xl bg-[#E0DCFF] border border-purple-200/80 p-6 sm:p-7 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black uppercase">
                                        April Session-2
                                    </span>
                                    <span className="text-xs font-bold text-emerald-700">Score Improvement</span>
                                </div>
                                <h3 className="text-xl font-black text-slate-900 m-0">
                                    Percentile Jump &amp; Final Merit Consolidation
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                                    Focused post-board CBT mock sprints and Personal Error Diary audits helped students improve by <strong>+1.2 to +3.8 percentile points</strong> in April, expanding the 99+ club to 75+ and total qualifiers to 500+.
                                </p>
                            </div>

                            {/* Dual Session & Improvement Card */}
                            <div className="rounded-3xl bg-gradient-to-br from-[#280063] via-[#280063] to-[#280063] text-white p-6 sm:p-7 space-y-4 shadow-lg">
                                <span className="inline-block px-3 py-1 rounded-full bg-[#FFCC00] text-slate-950 text-xs font-black uppercase">
                                    Either or Both Sessions
                                </span>
                                <h3 className="text-xl font-black text-white m-0">
                                    500+ Dual-Session JEE Advanced Qualifiers
                                </h3>
                                <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed m-0">
                                    With zero mid-session teacher shuffles between January and April, over 500 classroom students qualified across either or both NTA sessions and transitioned seamlessly into JEE Advanced preparation.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 6. OUR ACHIEVERS SHARE THEIR SUCCESS STORIES + ADMISSION CTA              */}
                {/* ========================================================================= */}
                <section id="success-stories" className="py-14 sm:py-20 bg-[#f8fafc] border-t border-purple-100">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div className="space-y-2">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0">
                                    Our Achievers Share Their{' '}
                                    <span className="text-[#280063]">Success Stories</span>
                                </h2>
                                <p className="text-xs sm:text-sm text-slate-600 m-0">
                                    Real classroom experiences from 2026 toppers on how PCP Sikar’s faculty, CBT labs, and doubt desks shaped their rank.
                                </p>
                            </div>
                            <Link
                                href={`${basePath}/courses/iit-jee`}
                                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline"
                            >
                                <span>Explore JEE Courses</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {FEATURED_2026_TOPPERS.map((story) => (
                                <div
                                    key={`story-${story.name}`}
                                    className="rounded-3xl bg-white border border-purple-200/75 p-6 flex flex-col justify-between gap-4 shadow-2xs"
                                >
                                    <div className="space-y-3">
                                        <Quote className="w-6 h-6 text-[#280063]/40" />
                                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                                            “{story.quote}”
                                        </p>
                                    </div>
                                    <div className="pt-3 border-t border-purple-100 flex items-center justify-between gap-2">
                                        <div>
                                            <div className="text-sm font-black text-[#280063]">{story.name}</div>
                                            <div className="text-xs font-bold text-slate-500">{story.rank}</div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActiveRankerModal({
                                                    ...story,
                                                    examLabel: story.tag,
                                                    score: story.rank,
                                                })
                                            }
                                            className="px-3 py-1.5 rounded-lg bg-[#E0DCFF] hover:bg-[#280063] text-[#280063] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                                        >
                                            Read Story
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <BlogFooter />

            <TopperStoryModal ranker={activeRankerModal} onClose={() => setActiveRankerModal(null)} />
            <ImageLightboxModal banner={lightboxBanner} onClose={() => setLightboxBanner(null)} />
        </div>
    );
}
