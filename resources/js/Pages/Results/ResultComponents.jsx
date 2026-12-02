// @ts-nocheck
import React, { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Award,
    CheckCircle2,
    ChevronRight,
    GraduationCap,
    Phone,
    Quote,
    ShieldCheck,
    Sparkles,
    Trophy,
    X,
} from 'lucide-react';

export function ResultFolderTabs({ folders = [], activeKey = 'all', dark = false }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    return (
        <div className="flex flex-wrap items-center gap-1.5">
            <Link
                href={`${basePath}/results`}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all no-underline ${
                    activeKey === 'all'
                        ? 'bg-[#280063] text-white'
                        : dark
                            ? 'bg-white/10 text-white hover:bg-white/20'
                            : 'bg-[#E0DCFF] text-slate-700 hover:bg-[#ebe4f7] hover:text-[#280063]'
                }`}
            >
                <Trophy className="w-3.5 h-3.5" />
                <span>Overview Hub</span>
            </Link>
            {folders.map((folder) => {
                const isActive = activeKey === folder.id;
                return (
                    <Link
                        key={folder.id}
                        href={`${basePath}${folder.url}`}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all no-underline ${
                            isActive
                                ? 'bg-[#280063] text-white'
                                : dark
                                    ? 'bg-white/10 text-white hover:bg-white/20'
                                    : 'bg-[#E0DCFF] text-slate-700 hover:bg-[#ebe4f7] hover:text-[#280063]'
                        }`}
                    >
                        <span>{folder.shortTitle}</span>
                        <ChevronRight className="w-3.5 h-3.5 opacity-75" />
                    </Link>
                );
            })}
        </div>
    );
}

export function TopperSpotlightCard({ ranker, onSelect }) {
    return (
        <button
            type="button"
            onClick={() => onSelect && onSelect(ranker)}
            className="w-full text-left bg-white rounded-2xl p-5 border border-purple-200/55 hover:border-[#280063]/45 hover:bg-[#fdfcff] transition-all duration-300 flex items-start gap-4 group cursor-pointer"
        >
            {ranker.image ? (
                <div className="relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-gradient-to-b from-[#3d1172] via-[#2b0750] to-[#280063] ring-2 ring-purple-100 group-hover:ring-[#280063]/40 overflow-hidden shrink-0 flex items-end justify-center transition-all">
                    <div className="absolute inset-1 rounded-full border border-dashed border-white/20 pointer-events-none" />
                    <img
                        src={ranker.image}
                        alt={`${ranker.name} — ${ranker.rank}`}
                        className="relative z-10 w-full h-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                    />
                </div>
            ) : (
                <div className="w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-[#280063] text-white font-black text-xl flex items-center justify-center shrink-0">
                    {ranker.name?.charAt(0) || 'P'}
                </div>
            )}

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#280063] text-white text-xs font-black tracking-wide">
                        {ranker.rank}
                    </span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-bold">
                        {ranker.examLabel || ranker.tag}
                        {ranker.year ? ` • ${ranker.year}` : ''}
                    </span>
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-[#280063] transition-colors truncate m-0">
                    {ranker.name}
                </h3>

                <p className="text-xs font-bold text-[#280063] truncate mt-0.5 mb-0">
                    {ranker.score || ranker.tag}
                </p>

                <div className="flex items-center justify-between gap-2 mt-2.5 pt-2.5 border-t border-purple-100/80">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-600 truncate">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{ranker.college}</span>
                    </span>
                    {onSelect && (
                        <span className="text-xs font-bold text-[#280063] group-hover:translate-x-0.5 transition-transform shrink-0 flex items-center gap-0.5">
                            Story <ArrowRight className="w-3 h-3" />
                        </span>
                    )}
                </div>
            </div>
        </button>
    );
}

export function TopperStoryModal({ ranker, onClose }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    useEffect(() => {
        if (!ranker) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [ranker, onClose]);

    if (!ranker) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div
                className="bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-purple-200 overflow-hidden relative"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] p-5 sm:p-6 text-white relative">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-4">
                        {ranker.image ? (
                            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] border-2 border-white/60 ring-2 ring-purple-300/30 shadow-lg overflow-hidden shrink-0 flex items-end justify-center">
                                <img
                                    src={ranker.image}
                                    alt={ranker.name}
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>
                        ) : (
                            <div className="w-20 h-20 rounded-2xl bg-white/15 text-white font-black text-2xl flex items-center justify-center shrink-0">
                                {ranker.name?.charAt(0) || 'P'}
                            </div>
                        )}
                        <div className="min-w-0 pr-6">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-[#280063] text-xs font-black uppercase tracking-wider mb-1.5">
                                {ranker.rank} • {ranker.examLabel || 'PCP Ranker'} {ranker.year || ''}
                            </span>
                            <h3 className="text-xl font-black text-white leading-tight truncate">
                                {ranker.name}
                            </h3>
                            <p className="text-xs text-purple-200 font-medium mt-0.5 truncate">
                                {ranker.college}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#E0DCFF] border border-purple-100 p-3">
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Score / Milestone</div>
                            <div className="text-xs sm:text-sm font-black text-[#280063] mt-0.5">{ranker.score || ranker.rank}</div>
                        </div>
                        <div className="rounded-xl bg-[#E0DCFF] border border-purple-100 p-3">
                            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Enrollment Mode</div>
                            <div className="text-xs sm:text-sm font-black text-[#280063] mt-0.5">{ranker.classroomMode || ranker.batch || 'Classroom Student'}</div>
                        </div>
                    </div>

                    {ranker.quote && (
                        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 relative">
                            <Quote className="w-5 h-5 text-purple-300 mb-1.5" />
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                                "{ranker.quote}"
                            </p>
                        </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600">
                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                            <span>Verified Regular Classroom Selection</span>
                        </span>

                        <Link
                            href={`${basePath}/courses`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs font-bold no-underline transition-colors"
                        >
                            <span>Explore Batch</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function ImageLightboxModal({ banner, onClose }) {
    useEffect(() => {
        if (!banner) return;
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [banner, onClose]);

    if (!banner) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close preview"
                    className="absolute -top-11 right-0 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                    <X className="w-4 h-4" />
                    <span>Close</span>
                </button>
                <div className="rounded-2xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl">
                    <img src={banner.src} alt={banner.title} className="w-full max-h-[82vh] object-contain mx-auto" />
                    {banner.title && (
                        <div className="px-5 py-3 bg-[#280063] text-white text-xs sm:text-sm font-bold border-t border-white/10">
                            {banner.title}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export function AuthenticitySection({ pillars = [], variant = 'light', bgClass = 'bg-white', bgStyle = undefined }) {
    if (!pillars || pillars.length === 0) return null;

    const isDark = variant === 'dark';

    return (
        <section
            id="authenticity-section"
            style={
                isDark
                    ? bgStyle || {
                          backgroundColor: '#0b132b',
                          backgroundImage:
                              'radial-gradient(ellipse 60% 55% at 15% 25%, rgba(16, 185, 129, 0.16) 0%, transparent 65%), radial-gradient(ellipse 55% 55% at 85% 80%, rgba(56, 189, 248, 0.14) 0%, transparent 70%), linear-gradient(135deg, #0b132b 0%, #16224a 52%, #0f172a 100%)',
                      }
                    : bgStyle
            }
            className={`py-14 sm:py-20 relative overflow-hidden ${
                isDark ? 'text-white' : bgClass
            }`}
        >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
                    <div>
                        <h2
                            className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight m-0 ${
                                isDark ? 'text-white' : 'text-slate-900'
                            }`}
                        >
                            Why parents trust{' '}
                            <span className={isDark ? 'text-emerald-300' : 'text-[#280063]'}>
                                PCP Sikar verification
                            </span>
                        </h2>
                    </div>
                    <p
                        className={`text-xs sm:text-sm max-w-md leading-relaxed m-0 ${
                            isDark ? 'text-slate-200/90' : 'text-slate-600'
                        }`}
                    >
                        Every AIR and percentile card published here tracks directly to physical classroom enrollment at PCP Sikar campuses.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                    {pillars.map((pillar, idx) => (
                        <div
                            key={idx}
                            className={`rounded-2xl p-6 sm:p-7 transition-all ${
                                isDark
                                    ? 'bg-white/10 backdrop-blur-sm border border-sky-300/20'
                                    : 'bg-[#faf8ff] border border-purple-200/70'
                            }`}
                        >
                            <div
                                className={`text-xs font-black tracking-wider mb-3 ${
                                    isDark ? 'text-emerald-300' : 'text-[#280063]'
                                }`}
                            >
                                0{idx + 1}
                            </div>
                            <h3
                                className={`text-lg font-bold mb-2 ${
                                    isDark ? 'text-white' : 'text-slate-900'
                                }`}
                            >
                                {pillar.title}
                            </h3>
                            <p
                                className={`text-xs sm:text-sm leading-relaxed m-0 font-normal ${
                                    isDark ? 'text-slate-200/90' : 'text-slate-600'
                                }`}
                            >
                                {pillar.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function ResultsAdmissionCta() {
    return null;
}
