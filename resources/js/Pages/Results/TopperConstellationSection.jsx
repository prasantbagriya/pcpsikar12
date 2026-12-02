// @ts-nocheck
import React, { useState } from 'react';
import { ArrowRight, Plus, Quote, Sparkles } from 'lucide-react';

const MEDALLION_PLACEMENTS = [
    { pos: 'top-[4%] left-[4%]', size: 'w-28 h-28 lg:w-32 lg:h-32', badgePos: '-bottom-2.5' },
    { pos: 'top-[6%] left-[37%]', size: 'w-24 h-24 lg:w-28 lg:h-28', badgePos: '-bottom-2.5' },
    { pos: 'top-[38%] left-[19%]', size: 'w-24 h-24 lg:w-28 lg:h-28', badgePos: '-bottom-2.5' },
    { pos: 'top-[10%] right-[11%]', size: 'w-28 h-28 lg:w-32 lg:h-32', badgePos: '-bottom-2.5' },
    { pos: 'bottom-[8%] left-[7%]', size: 'w-24 h-24 lg:w-28 lg:h-28', badgePos: '-bottom-2.5' },
    { pos: 'bottom-[6%] left-[44%]', size: 'w-28 h-28 lg:w-32 lg:h-32', badgePos: '-bottom-2.5' },
];

export default function TopperConstellationSection({
    topperRoster = [],
    description = '',
    plusLabel = '500+',
    plusTitle = 'View all verified annual records',
    onSelectTopper = () => {},
    borderBottom = false,
}) {
    const [activeTopperIdx, setActiveTopperIdx] = useState(0);
    const roster = topperRoster.slice(0, 6);
    const activeTopper = roster[activeTopperIdx] || roster[0];

    const formatRankBadge = (rank = '') => String(rank).replace(' %tile', '%');

    return (
        <section
            id="single-toppers"
            className={`py-12 sm:py-20 lg:py-24 bg-white overflow-hidden ${
                borderBottom ? 'border-b border-purple-100/60' : ''
            }`}
        >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left Column: Editorial Intro + Upgraded Active Topper Spotlight + Quick Selector */}
                    <div className="lg:col-span-5 space-y-5">
                        <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight m-0">
                            Toppers who stayed strictly on{' '}
                            <span className="text-[#280063] underline decoration-[#280063]/30 decoration-4 underline-offset-4">
                                classroom discipline
                            </span>
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal m-0">
                            {description}
                        </p>

                        {/* Upgraded Active Topper Spotlight Card */}
                        {activeTopper && (
                            <div className="rounded-2xl bg-gradient-to-br from-[#f6f2fc] via-[#faf8fe] to-white border border-purple-200/70 p-4 sm:p-5 shadow-xs space-y-3.5">
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-gradient-to-b from-[#3d1172] to-[#280063] ring-2 ring-[#280063]/20 shrink-0">
                                            <img
                                                src={activeTopper.image}
                                                alt={activeTopper.name}
                                                className="w-full h-full object-cover object-top"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#280063] text-white text-xs font-bold">
                                                    {activeTopper.rank}
                                                </span>
                                                <span className="text-xs font-bold text-[#280063]">
                                                    • {activeTopper.year}
                                                </span>
                                            </div>
                                            <div className="text-base sm:text-lg font-black text-slate-900 truncate">
                                                {activeTopper.name}
                                            </div>
                                            <div className="text-xs font-semibold text-slate-600 truncate">
                                                {activeTopper.college}
                                                {activeTopper.tag ? ` · ${activeTopper.tag}` : ''}
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => onSelectTopper(activeTopper)}
                                        className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer shadow-xs"
                                    >
                                        <span>Read Story</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                {activeTopper.quote && (
                                    <div className="pt-2.5 border-t border-purple-200/50 flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                                        <Quote className="w-3.5 h-3.5 text-[#280063] shrink-0 mt-0.5" />
                                        <span className="line-clamp-2 italic">“{activeTopper.quote}”</span>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={() => onSelectTopper(activeTopper)}
                                    className="sm:hidden w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-sm font-semibold transition-colors cursor-pointer"
                                >
                                    <span>Inspect Rank Journey</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Mobile Crisp Snap Grid + Desktop Floating Constellation */}
                    <div className="lg:col-span-7">
                        {/* MOBILE VIEW: Clean 2-Row / Horizontal Snap Circular Portrait Showcase (no awkward clipping) */}
                        <div className="sm:hidden">
                            <div className="flex items-center justify-between mb-3 px-0.5">
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 inline-flex items-center gap-1">
                                    <Sparkles className="w-3 h-3 text-[#280063]" />
                                    Tap any portrait for full story
                                </span>
                                <a
                                    href="#yearwise-highlights"
                                    className="text-xs font-bold text-[#280063] no-underline"
                                >
                                    {plusLabel} Verified →
                                </a>
                            </div>
                            <div className="grid grid-cols-3 gap-3.5">
                                {roster.map((t, idx) => {
                                    const isActive = activeTopperIdx === idx;
                                    return (
                                        <button
                                            key={`mob-${t.name}-${idx}`}
                                            type="button"
                                            onClick={() => {
                                                setActiveTopperIdx(idx);
                                                onSelectTopper(t);
                                            }}
                                            className={`group flex flex-col items-center text-center p-2.5 rounded-2xl transition-all cursor-pointer border ${
                                                isActive
                                                    ? 'bg-[#f6f2fc] border-[#280063]/40 shadow-sm'
                                                    : 'bg-[#E0DCFF] border-purple-100 hover:border-purple-200'
                                            }`}
                                        >
                                            <div
                                                className={`relative w-20 h-20 rounded-full overflow-hidden bg-gradient-to-b from-[#3d1172] via-[#2b0750] to-[#280063] mb-2 transition-transform ${
                                                    isActive
                                                        ? 'ring-3 ring-[#280063] scale-[1.03]'
                                                        : 'ring-2 ring-white shadow-sm'
                                                }`}
                                            >
                                                <img
                                                    src={t.image}
                                                    alt={`${t.name} — ${t.rank}`}
                                                    className="w-full h-full object-cover object-top"
                                                />
                                            </div>
                                            <div className="text-xs font-black text-slate-900 leading-tight line-clamp-1">
                                                {t.name.split(' ')[0]}
                                            </div>
                                            <div
                                                className={`mt-1 px-2 py-0.5 rounded-full text-xs font-bold whitespace-nowrap ${
                                                    isActive
                                                        ? 'bg-[#280063] text-white'
                                                        : 'bg-white text-[#280063] border border-purple-100'
                                                }`}
                                            >
                                                {formatRankBadge(t.rank)}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* DESKTOP & TABLET VIEW: Signature Floating Circular Constellation with Subtle Aura */}
                        <div className="hidden sm:block relative">
                            <style>{`
                                @keyframes topperConstellationScrollRtl {
                                    0% {
                                        transform: translate3d(0, 0, 0);
                                    }
                                    100% {
                                        transform: translate3d(-50%, 0, 0);
                                    }
                                }
                                .topper-constellation-track {
                                    display: flex;
                                    width: max-content;
                                    animation: topperConstellationScrollRtl 34s linear infinite;
                                    will-change: transform;
                                }
                                .topper-constellation-wrapper:hover .topper-constellation-track {
                                    animation-play-state: paused;
                                }
                            `}</style>

                            {/* Subtle Radial Lavender Aura */}
                            <div
                                className="pointer-events-none absolute inset-4 rounded-3xl"
                                style={{
                                    background:
                                        'radial-gradient(ellipse 75% 75% at 50% 50%, rgba(124, 58, 237, 0.08) 0%, rgba(244, 241, 250, 0.45) 48%, rgba(255, 255, 255, 0) 78%)',
                                }}
                            />

                            <div className="relative w-full overflow-hidden topper-constellation-wrapper py-3">
                                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-20" />
                                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-20" />

                                <div className="topper-constellation-track">
                                    {[0, 1].map((clusterIdx) => (
                                        <div
                                            key={`constellation-cluster-${clusterIdx}`}
                                            className="relative h-[400px] lg:h-[430px] w-[640px] lg:w-[690px] shrink-0 mr-10 lg:mr-14"
                                        >
                                            {roster.map((t, idx) => {
                                                const cfg = MEDALLION_PLACEMENTS[idx] || MEDALLION_PLACEMENTS[5];
                                                const isActive = activeTopperIdx === idx;
                                                return (
                                                    <button
                                                        key={`${t.name}-${t.year}-${clusterIdx}-${idx}`}
                                                        type="button"
                                                        onMouseEnter={() => setActiveTopperIdx(idx)}
                                                        onClick={() => {
                                                            setActiveTopperIdx(idx);
                                                            onSelectTopper(t);
                                                        }}
                                                        className={`group absolute ${cfg.pos} ${cfg.size} rounded-full transition-all duration-300 cursor-pointer focus:outline-none ${
                                                            isActive
                                                                ? 'z-30 scale-[1.08] ring-4 ring-[#280063] shadow-[0_24px_54px_rgba(46,8,84,0.28)]'
                                                                : 'z-10 ring-4 ring-white shadow-[0_14px_34px_rgba(46,8,84,0.14)] hover:scale-[1.06] hover:z-20'
                                                        }`}
                                                        title={`${t.name} (${t.rank})`}
                                                    >
                                                        <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#3d1172] via-[#2b0750] to-[#280063] relative flex items-end justify-center">
                                                            <div className="w-full h-full flex items-end justify-center pt-1.5">
                                                                <img
                                                                    src={t.image}
                                                                    alt={`${t.name} — ${t.rank}`}
                                                                    className="w-full h-full object-cover object-top"
                                                                />
                                                            </div>
                                                        </div>
                                                        <span
                                                            className={`absolute left-1/2 -translate-x-1/2 ${cfg.badgePos} px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap shadow-sm transition-colors ${
                                                                isActive
                                                                    ? 'bg-[#280063] text-white'
                                                                    : 'bg-white text-[#280063] border border-purple-100'
                                                            }`}
                                                        >
                                                            {t.name.split(' ')[0]} · {formatRankBadge(t.rank)}
                                                        </span>
                                                    </button>
                                                );
                                            })}

                                            <a
                                                href="#yearwise-highlights"
                                                title={plusTitle}
                                                className="absolute top-[42%] right-[1%] w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-br from-[#D8CCFC] via-[#d7ccf0] to-[#b9a7e4] text-[#280063] flex flex-col items-center justify-center ring-4 ring-white shadow-lg hover:scale-105 transition-transform no-underline"
                                            >
                                                <Plus className="w-5 h-5 text-[#280063]" />
                                                <span className="text-xs font-bold">{plusLabel}</span>
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="text-center mt-1 text-xs font-medium text-slate-400">
                                Hover to pause constellation • Click any portrait to inspect full rank journey
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
