// @ts-nocheck
import React, { useState } from 'react';
import {
    TrendingUp,
    CheckCircle2,
    Sparkles,
    Zap,
    BarChart3,
    ArrowUpRight,
    Award,
} from 'lucide-react';

/**
 * Enhanced Multi-Year Trajectory & Performance Over the Years (2023 - 2026)
 * Reusable across JEE Main, JEE Advanced, NEET-UG, and Main Results Hub.
 */
export default function PerformanceComparisonChart({
    chart = null,
    examType = 'jee-main',
    id = 'performance-chart',
}) {
    // Default fallback series customized per exam if not provided in backend
    const defaultData = {
        'jee-main': {
            title: 'Performance Over the Years (2023 – 2026)',
            subtitle: 'Yearwise progression of verified annual JEE engineering selections and 99+ percentile performance benchmarks.',
            metric1Label: 'Annual Selections',
            metric2Label: '99+ %tile Club',
            growthBadge: '+123% Selection Expansion',
            series: [
                {
                    year: '2023',
                    selectionsValue: 224,
                    selectionsLabel: '224+ Engineering Pool',
                    secondaryValue: 40,
                    secondaryDisplay: 'Leading 99+ Share',
                    peakNote: 'Multi-Campus CBT Lab Rollout',
                    driver: 'Smart Classroom + Digital CBT Drills',
                    highlights: [
                        'Expanded computer testing labs delivered consistent 99+ percentile breakthroughs across Sikar.',
                        'Early syllabus coverage enabled 4+ months of full-length NTA simulated tests.',
                    ],
                },
                {
                    year: '2024',
                    selectionsValue: 300,
                    selectionsLabel: '300+ Adv / 380+ NIT',
                    secondaryValue: 56,
                    secondaryDisplay: '95%+ Board & 99+ Club',
                    peakNote: 'Dual-Session Dominance',
                    driver: 'Error-Diary & DPP Micro Tracking',
                    highlights: [
                        '740+ combined IIT & NIT seat conversions backed by 380+ direct NIT admissions.',
                        'Consistent 99+ percentile distribution across both English and Hindi medium batches.',
                    ],
                },
                {
                    year: '2025',
                    selectionsValue: 380,
                    selectionsLabel: '380+ Premier NIT Admits',
                    secondaryValue: 84,
                    secondaryDisplay: '102+ in 99+ %tile',
                    peakNote: '99.9677 %tile (Vivek Gupta)',
                    driver: 'Drona & Super-50 Dual Session Sprint',
                    highlights: [
                        '102+ regular classroom students scored above 99 percentile across Session-1 & Session-2.',
                        '62+ students reached elite 99.9+ percentile, leading North Rajasthan.',
                    ],
                },
                {
                    year: '2026',
                    selectionsValue: 500,
                    selectionsLabel: '500+ Selections Track',
                    secondaryValue: 95,
                    secondaryDisplay: '75+ (99+ Club) • 6/11 Toppers',
                    peakNote: '99.9768 %tile (Navdeep Mann)',
                    driver: 'With Class XII Integrated Mentoring',
                    highlights: [
                        'Navdeep Mann delivered Sikar Coaching Topper score of 99.9768 percentile with Class XII.',
                        '6 of Sikar’s Top 11 JEE Main toppers emerged directly from PCP regular classrooms.',
                    ],
                },
            ],
        },
        'jee-advanced': {
            title: 'Performance Over the Years (2023 – 2026)',
            subtitle: 'Yearwise trajectory of regular classroom IIT qualifiers, top All-India Ranks, and 100% Super-50 conversion.',
            metric1Label: 'IIT Qualifiers',
            metric2Label: 'Top AIR & Super-50',
            growthBadge: '1-in-4 Classroom Selection Ratio',
            series: [
                {
                    year: '2023',
                    selectionsValue: 224,
                    selectionsLabel: '224+ IIT Qualifiers',
                    secondaryValue: 45,
                    secondaryDisplay: '12-Hr Faculty Desks',
                    peakNote: 'Dual-Paper Mock Testing',
                    driver: 'Paper-1 & Paper-2 Rigor',
                    highlights: [
                        '12-hour continuous faculty doubt counters solved every Advanced backlog on the same day.',
                        'Multi-campus mock testing simulated exact NTA Advanced interface and question difficulty.',
                    ],
                },
                {
                    year: '2024',
                    selectionsValue: 300,
                    selectionsLabel: '300+ Advanced / 740+ Seats',
                    secondaryValue: 65,
                    secondaryDisplay: '100% Super-50 Conv.',
                    peakNote: '740+ IIT & NIT Conversions',
                    driver: '100% Super-50 Batch Conversion',
                    highlights: [
                        '100% qualification rate in the flagship Super-50 mentoring cohort.',
                        'Premier branch admissions across IIT Bombay, IIT Delhi, IIT Kanpur & IIT Roorkee.',
                    ],
                },
                {
                    year: '2025',
                    selectionsValue: 350,
                    selectionsLabel: '350+ IIT Qualifiers',
                    secondaryValue: 78,
                    secondaryDisplay: '1:4 Selection Ratio',
                    peakNote: 'AIR 1096 & 1148 Ranks',
                    driver: 'Super-50 Problem Marathons',
                    highlights: [
                        'Mahendra Kala secured AIR 1096 and Neeraj Kumawat achieved AIR 1148 in JEE Advanced 2025.',
                        'Sustained 1-in-4 classroom selection ratio—outperforming national coaching averages.',
                    ],
                },
                {
                    year: '2026',
                    selectionsValue: 420,
                    selectionsLabel: '420+ IIT Pool / 4 Under 800',
                    secondaryValue: 95,
                    secondaryDisplay: 'AIR 225 Sikar Topper',
                    peakNote: '04 Under AIR 800 (With XII)',
                    driver: 'With Class XII Integrated Pods',
                    highlights: [
                        'Vivek Gupta achieved AIR 225 (IIT Bombay) as Sikar’s Coaching Topper.',
                        '4 students inside AIR 800 (Navdeep Mann AIR 469, Braj Kishor AIR 677, Vikas AIR 779) alongside Class XII Boards.',
                    ],
                },
            ],
        },
        'neet': {
            title: 'Performance Over the Years (2023 – 2026)',
            subtitle: 'Progression of verified annual Government MBBS selections, AIIMS admissions, and 700+ score milestones.',
            metric1Label: 'Govt MBBS Admits',
            metric2Label: '700+ Score Club',
            growthBadge: 'AIR 1 (720/720) Perfect Score Legacy',
            series: [
                {
                    year: '2023',
                    selectionsValue: 780,
                    selectionsLabel: '780+ Govt MBBS Seats',
                    secondaryValue: 45,
                    secondaryDisplay: '28+ in 680+ Club',
                    peakNote: 'AIIMS & SMS Admissions',
                    driver: 'NCERT Line-by-Line Botany & Zoology',
                    highlights: [
                        'State-level merit with consistent 350+/360 Biology sectional averages.',
                        'Supervised residential hostel study sessions eliminated distractions.',
                    ],
                },
                {
                    year: '2024',
                    selectionsValue: 980,
                    selectionsLabel: '980+ Govt MBBS Seats',
                    secondaryValue: 75,
                    secondaryDisplay: 'AIR 1 (720/720) Perfect',
                    peakNote: 'Historic Classroom AIR 1',
                    driver: 'Historic 720/720 Classroom System',
                    highlights: [
                        'Devesh Joshi etched national history with a flawless 720/720 All-India Rank 1.',
                        '980+ students admitted to premier Government Medical Colleges across 28 states.',
                    ],
                },
                {
                    year: '2025',
                    selectionsValue: 1150,
                    selectionsLabel: '1,150+ MBBS Admissions',
                    secondaryValue: 88,
                    secondaryDisplay: '48+ Above 700 Marks',
                    peakNote: '94.6% Batch Qualification',
                    driver: 'NCERT Assertion-Reason Drills',
                    highlights: [
                        '1,150+ students entered AIIMS and prestigious State Medical Colleges.',
                        '48+ regular classroom scholars scored above 700/720 marks.',
                    ],
                },
                {
                    year: '2026',
                    selectionsValue: 1300,
                    selectionsLabel: '1,300+ Medical Track',
                    secondaryValue: 98,
                    secondaryDisplay: 'AIR 87 (AIIMS Delhi)',
                    peakNote: '10 in Top-500 India',
                    driver: 'With Class XII Medical Excellence',
                    highlights: [
                        'Saurabh Agarwal secured AIR 87 overall alongside Class XII Boards for AIIMS New Delhi.',
                        '10 regular scholars finished inside Top-500 India and 18 inside Top-1000.',
                    ],
                },
            ],
        },
        'overall': {
            title: 'Performance Over the Years (2023 – 2026)',
            subtitle: 'Cumulative multi-year progression of verified engineering & medical entrance admissions from PCP regular classrooms.',
            metric1Label: 'Combined IIT/NIT & MBBS Admits',
            metric2Label: 'Elite Score & Top AIRs',
            growthBadge: '15,000+ Verified Doctors & Engineers',
            series: [
                {
                    year: '2023',
                    selectionsValue: 1004,
                    selectionsLabel: '1,004+ Selections (780 MBBS + 224 Eng)',
                    secondaryValue: 48,
                    secondaryDisplay: 'District-Leading Ranks',
                    peakNote: 'Dual-Campus CBT Expansion',
                    driver: 'Continuous 12-Hour Doubt Counters',
                    highlights: [
                        'Comprehensive residential setup ensured continuous syllabus revisions and 8 AM - 8 PM doubt clearance.',
                        'Consistent high selections across Class XII integrated and dropper cohorts.',
                    ],
                },
                {
                    year: '2024',
                    selectionsValue: 1280,
                    selectionsLabel: '1,280+ Selections (980 MBBS + 300 Eng)',
                    secondaryValue: 78,
                    secondaryDisplay: 'AIR 1 (720/720) & 740+ Seats',
                    peakNote: 'Classroom AIR 1 Record',
                    driver: 'Super-50 & Drona Batch Immersion',
                    highlights: [
                        'Devesh Joshi scored 720/720 for AIR 1 in NEET-UG from regular classroom.',
                        '100% Super-50 cohort qualified for JEE Advanced with 740+ premier seats.',
                    ],
                },
                {
                    year: '2025',
                    selectionsValue: 1530,
                    selectionsLabel: '1,530+ Selections (1,150 MBBS + 380 Eng)',
                    secondaryValue: 88,
                    secondaryDisplay: 'AIR 225 & 102+ in 99+%tile',
                    peakNote: 'Sikar #1 Coaching Ranker',
                    driver: '12-Hour Daily Faculty Doubt Desks',
                    highlights: [
                        'Vivek Gupta achieved AIR 225 in JEE Advanced and 99.9677 percentile in JEE Main.',
                        '1,150+ MBBS selections and 380+ premier NIT/IIIT seats converted.',
                    ],
                },
                {
                    year: '2026',
                    selectionsValue: 1800,
                    selectionsLabel: '1,800+ Annual Selections Track',
                    secondaryValue: 98,
                    secondaryDisplay: '99.9768%tile • AIR 87 AIIMS • 4 Under 800',
                    peakNote: 'Dual-Wing National Milestones',
                    driver: 'Integrated Schooling + Competitive Pods',
                    highlights: [
                        'Navdeep Mann achieved 99.9768 percentile (IIT Delhi) alongside Class XII Boards.',
                        'Saurabh Agarwal scored AIR 87 for AIIMS New Delhi alongside Class XII Boards.',
                    ],
                },
            ],
        },
    };

    const activeConfig = defaultData[examType] || defaultData['jee-main'];

    const effectiveTitle = chart?.title || activeConfig.title;
    const effectiveSubtitle = chart?.subtitle || activeConfig.subtitle;
    const effectiveMetric1Label = chart?.metric1Label || activeConfig.metric1Label;
    const effectiveMetric2Label = chart?.metric2Label || activeConfig.metric2Label;
    const effectiveGrowthBadge = chart?.growthBadge || activeConfig.growthBadge;
    const series = (chart?.series && chart.series.length > 0) ? chart.series : activeConfig.series;

    const [hoveredYear, setHoveredYear] = useState('2026');

    // Find the currently active year data point
    const activePoint = series.find((s) => s.year === hoveredYear) || series[series.length - 1];

    // Find max primary selection value for percentage height scaling
    const maxSelections = Math.max(...series.map((s) => Number(s.selectionsValue) || 100), 100);

    return (
        <section
            id={id}
            className="py-14 sm:py-20 bg-[#E0DCFF] text-slate-900 scroll-mt-16 border-y border-purple-100/70"
        >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Row: Eyebrow, Title, Subtitle, and Growth Badge */}
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#280063] text-xs font-bold uppercase tracking-wider mb-2.5 shadow-2xs border border-purple-100">
                            <TrendingUp className="w-3.5 h-3.5 text-[#280063]" />
                            <span>Multi-Year Trajectory • 2023 – 2026</span>
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-slate-900 tracking-tight leading-tight m-0">
                            Performance Over the <span className="text-[#280063]">Years</span>
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 mt-2.5 m-0 leading-relaxed font-normal">
                            {effectiveSubtitle}
                        </p>
                    </div>

                    <div className="shrink-0 flex items-center gap-3">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-purple-200/80 text-[#280063] text-xs font-bold shadow-2xs">
                            <Sparkles className="w-3.5 h-3.5 text-[#280063]" />
                            <span>{effectiveGrowthBadge}</span>
                        </span>
                    </div>
                </div>

                {/* Main 2-Column Architectural Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left Column: Interactive Hairline Dual-Bar Chart Card (7 Cols) */}
                    <div className="lg:col-span-7 rounded-2xl bg-white border border-purple-200/60 p-6 sm:p-8 flex flex-col justify-between shadow-xs">
                        <div>
                            {/* Legend and user hint */}
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                                <div className="text-sm font-black text-slate-900 flex items-center gap-2">
                                    <BarChart3 className="w-4 h-4 text-[#280063]" />
                                    <span>Annual Trend & Benchmarks</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs font-bold">
                                    <span className="inline-flex items-center gap-1.5 text-[#280063]">
                                        <span className="w-2.5 h-2.5 rounded-xs bg-[#280063] inline-block" />
                                        {effectiveMetric1Label}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 text-[#280063]">
                                        <span className="w-2.5 h-2.5 rounded-xs bg-[#7c3aed] inline-block" />
                                        {effectiveMetric2Label}
                                    </span>
                                </div>
                            </div>

                            {/* Chart Stage */}
                            <div className="bg-[#E0DCFF] border border-purple-100/90 rounded-2xl p-4 sm:p-6 relative">
                                <div className="relative h-56 pb-2 grid grid-cols-4 gap-2 sm:gap-6 items-end">
                                    {series.map((item) => {
                                        const selPct = Math.max(22, Math.round((item.selectionsValue / maxSelections) * 100));
                                        const secPct = Math.max(24, Math.min(100, item.secondaryValue || item.percentileValue || 50));
                                        const isFocused = hoveredYear === item.year;

                                        return (
                                            <button
                                                key={item.year}
                                                type="button"
                                                onMouseEnter={() => setHoveredYear(item.year)}
                                                onClick={() => setHoveredYear(item.year)}
                                                aria-label={`Session ${item.year} details`}
                                                className={`relative z-10 h-full flex flex-col justify-end items-center cursor-pointer focus:outline-none rounded-xl p-1.5 transition-all duration-200 ${
                                                    isFocused
                                                        ? 'bg-white shadow-sm ring-2 ring-[#280063] scale-[1.02]'
                                                        : 'hover:bg-white/70 opacity-90 hover:opacity-100'
                                                }`}
                                            >
                                                {/* Bar Pair */}
                                                <div className="flex items-end justify-center gap-1.5 sm:gap-2.5 w-full h-40">
                                                    {/* Primary Bar: Deep Royal Purple */}
                                                    <div className="flex flex-col items-center justify-end h-full w-5 sm:w-8">
                                                        <span className="text-xs sm:text-xs font-bold text-[#280063] mb-1 tabular-nums whitespace-nowrap">
                                                            {item.selectionsValue}+
                                                        </span>
                                                        <div
                                                            className="w-full rounded-t-md bg-gradient-to-t from-[#1d0436] via-[#280063] to-[#430a75] transition-all duration-500 shadow-2xs"
                                                            style={{ height: `${selPct}%` }}
                                                        />
                                                    </div>

                                                    {/* Secondary Bar: Electric Violet */}
                                                    <div className="flex flex-col items-center justify-end h-full w-5 sm:w-8">
                                                        <span className="text-xs sm:text-xs font-bold text-[#280063] mb-1 tabular-nums whitespace-nowrap">
                                                            {item.secondaryDisplay ? (
                                                                item.secondaryDisplay.split(' ')[0]
                                                            ) : item.percentileDisplay ? (
                                                                item.percentileDisplay.split(' ')[0]
                                                            ) : `${item.secondaryValue || 0}%`}
                                                        </span>
                                                        <div
                                                            className="w-full rounded-t-md bg-gradient-to-t from-[#581c87] via-[#7c3aed] to-[#a78bfa] transition-all duration-500 shadow-2xs"
                                                            style={{ height: `${secPct}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Year labels below columns */}
                                <div className="grid grid-cols-4 gap-2 sm:gap-6 pt-3 text-center border-t border-purple-100">
                                    {series.map((item) => (
                                        <div key={item.year}>
                                            <button
                                                type="button"
                                                onClick={() => setHoveredYear(item.year)}
                                                className={`w-full py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                                                    hoveredYear === item.year
                                                        ? 'bg-[#280063] text-white shadow-xs'
                                                        : 'text-slate-600 hover:text-slate-900 hover:bg-purple-100/60'
                                                }`}
                                            >
                                                {item.year}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Interactive summary strip */}
                        {activePoint && (
                            <div className="mt-5 pt-4 border-t border-purple-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="font-bold text-[#280063]">Session {activePoint.year} Focus:</span>
                                    <span className="font-semibold text-slate-700">{activePoint.selectionsLabel}</span>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] font-bold border border-purple-200/60">
                                    {activePoint.peakNote}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Deep-Dive Audit & Milestone Panel (5 Cols) */}
                    <div className="lg:col-span-5 rounded-2xl bg-white border border-purple-200/60 p-6 sm:p-7 shadow-xs flex flex-col justify-between">
                        <div>
                            {/* Year quick tabs */}
                            <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-purple-100">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                    Select Session Audit
                                </span>
                                <div className="flex items-center gap-1.5">
                                    {series.map((item) => (
                                        <button
                                            key={item.year}
                                            type="button"
                                            onClick={() => setHoveredYear(item.year)}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                                hoveredYear === item.year
                                                    ? 'bg-[#280063] text-white shadow-2xs'
                                                    : 'bg-purple-50 text-slate-700 hover:bg-purple-100'
                                            }`}
                                        >
                                            {item.year}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Active Year Milestone Header */}
                            {activePoint && (
                                <div className="space-y-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#280063] bg-[#E0DCFF] px-2.5 py-0.5 rounded-md mb-1.5">
                                                Session {activePoint.year} Audit
                                            </span>
                                            <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug m-0">
                                                {activePoint.peakNote}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* 2 High-Contrast Stat Cards */}
                                    <div className="grid grid-cols-2 gap-3 pt-1">
                                        <div className="rounded-xl bg-[#E0DCFF] p-3.5 border border-purple-100/90">
                                            <div className="text-2xl sm:text-3xl font-black text-[#280063] tabular-nums leading-none">
                                                {activePoint.selectionsValue}+
                                            </div>
                                            <div className="text-xs font-bold text-slate-700 mt-1.5 line-clamp-1">
                                                {effectiveMetric1Label}
                                            </div>
                                            <div className="text-xs text-slate-500 line-clamp-1">
                                                {activePoint.selectionsLabel}
                                            </div>
                                        </div>

                                        <div className="rounded-xl bg-[#E0DCFF] p-3.5 border border-purple-100/90">
                                            <div className="text-base sm:text-lg font-black text-[#280063] leading-snug line-clamp-1">
                                                {activePoint.secondaryDisplay || activePoint.percentileDisplay || `${activePoint.secondaryValue}%`}
                                            </div>
                                            <div className="text-xs font-bold text-slate-700 mt-1.5 line-clamp-1">
                                                {effectiveMetric2Label}
                                            </div>
                                            <div className="text-xs text-slate-500 line-clamp-1">
                                                Verified Benchmark
                                            </div>
                                        </div>
                                    </div>

                                    {/* Academic Driver Badge */}
                                    {activePoint.driver && (
                                        <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100 flex items-center gap-2.5 text-xs">
                                            <Zap className="w-4 h-4 text-[#280063] shrink-0" />
                                            <div>
                                                <span className="font-bold text-[#280063]">Academic Driver: </span>
                                                <span className="font-medium text-slate-700">{activePoint.driver}</span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Verified Highlights List */}
                                    {activePoint.highlights && activePoint.highlights.length > 0 && (
                                        <div className="space-y-2 pt-1">
                                            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                                                Classroom Milestones:
                                            </div>
                                            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 list-none p-0 m-0">
                                                {activePoint.highlights.map((hl, idx) => (
                                                    <li key={idx} className="flex items-start gap-2">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                        <span className="leading-snug">{hl}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Interactive hint footnote */}
                        <div className="mt-5 pt-3.5 border-t border-purple-100 text-xs text-slate-500 flex items-center justify-between">
                            <span>Audited exclusively from regular Sikar classrooms</span>
                            <span className="text-[#280063] font-bold">2023 – 2026 Archive</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
