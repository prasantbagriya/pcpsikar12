// @ts-nocheck
import React from 'react';

const FULL_CARD_PORTRAIT_MAP = {
    '/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg': '/uploads/pcp/theme_toppers/devesh_joshi.jpg',
    '/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg': '/uploads/pcp/theme_toppers/saurabh_agarwal.jpg',
};

/**
 * Contina-inspired Topper Showcase section styled in PCP Sikar's Dark Royal-Purple Velvet theme
 * with crisp white headline, full-bleed portraits, bottom-up gradients, and unclipped RTL scroll.
 */
export default function TopperStrategyMarquee({ rankers = [], onSelectTopper }) {
    // Select 8 distinct rankers with verified portraits so the odd/even tilt rhythm wraps seamlessly
    const marqueeToppers = React.useMemo(() => {
        const seenImages = new Set();
        const selected = [];

        for (const r of rankers) {
            if (!r?.image || seenImages.has(r.image)) continue;
            seenImages.add(r.image);
            selected.push(r);
            if (selected.length === 8) break;
        }

        if (selected.length % 2 === 1 && selected.length > 1) {
            selected.pop();
        }

        return selected;
    }, [rankers]);

    if (marqueeToppers.length === 0) return null;

    const loopItems = [...marqueeToppers, ...marqueeToppers];

    return (
        <section
            id="topper-marquee"
            style={{
                backgroundColor: '#E0DCFF',
                backgroundImage:
                    'radial-gradient(ellipse 65% 55% at 15% 18%, rgba(167, 139, 250, 0.16) 0%, transparent 65%), radial-gradient(ellipse 55% 55% at 85% 82%, rgba(251, 191, 36, 0.12) 0%, transparent 68%), linear-gradient(180deg, #ffffff 0%, #f7f3fc 52%, #ffffff 100%)',
            }}
            className="pt-10 pb-6 sm:pt-20 sm:pb-14 text-slate-900 relative overflow-x-clip scroll-mt-16"
        >
            {/* Full-Width Headline Header on Light Lavender Gradient Canvas */}
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-2 sm:mb-4 relative z-10">
                <h2 className="w-full text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 leading-[1.16] tracking-normal m-0">
                    If Top Ranks Feel Far, It’s Not a{' '}
                    <span className="text-[#280063] underline decoration-[#280063]/45 decoration-2 underline-offset-4">
                        Talent Problem
                    </span>
                    , It’s a{' '}
                    <span className="text-[#280063] underline decoration-[#280063]/45 decoration-2 underline-offset-4">
                        Strategy Problem
                    </span>
                </h2>
            </div>

            {/* Padded Masked Track Container (generous pt/pb inside mask bounds prevents any card clipping) */}
            <div
                id="topper-marquee-stage"
                style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
                }}
                className="relative w-full overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-32"
            >
                {/* Signature Luminous Lavender Wave Path Behind Cards */}
                <svg
                    viewBox="0 0 1440 240"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[220px] sm:h-[260px] z-0"
                >
                    <defs>
                        <linearGradient id="pcpTopperWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.22" />
                            <stop offset="50%" stopColor="#280063" stopOpacity="0.38" />
                            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.22" />
                        </linearGradient>
                    </defs>
                    <path
                        d="M -40 165 C 140 50, 290 195, 470 115 C 650 35, 790 205, 975 110 C 1155 18, 1300 180, 1480 95"
                        fill="none"
                        stroke="url(#pcpTopperWaveGrad)"
                        strokeWidth="12"
                        strokeLinecap="round"
                    />
                </svg>

                {/* Endless Right-to-Left Marquee Track (pauses only when directly hovering track) */}
                <div className="relative z-10 flex items-start jee-marquee-track jee-marquee-rtl hover:[animation-play-state:paused]">
                    {loopItems.map((ranker, idx) => {
                        const isTiltedRight = idx % 2 === 0;
                        const portraitSrc = FULL_CARD_PORTRAIT_MAP[ranker.image] || ranker.image;

                        // Four distinct jewel-tone card themes so adjacent cards pop cleanly off the dark royal stage
                        const cardThemes = [
                            {
                                cardBg: 'bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] border-violet-300/35',
                                badgeText: 'text-[#280063]',
                                scrim: 'linear-gradient(to top, #1e0b4b 0%, rgba(46, 16, 101, 0.94) 40%, rgba(76, 29, 149, 0.56) 70%, rgba(76, 29, 149, 0) 100%)',
                                halo: 'radial-gradient(circle at 50% 26%, rgba(221, 214, 254, 0.45) 0%, rgba(76, 29, 149, 0) 64%)',
                            },
                            {
                                cardBg: 'bg-gradient-to-b from-[#2563eb] via-[#1d4ed8] to-[#0f172a] border-sky-300/35',
                                badgeText: 'text-[#1e3a8a]',
                                scrim: 'linear-gradient(to top, #0b1636 0%, rgba(23, 37, 84, 0.95) 40%, rgba(29, 78, 216, 0.54) 70%, rgba(29, 78, 216, 0) 100%)',
                                halo: 'radial-gradient(circle at 50% 26%, rgba(186, 230, 253, 0.44) 0%, rgba(29, 78, 216, 0) 64%)',
                            },
                            {
                                cardBg: 'bg-gradient-to-b from-[#0d9488] via-[#0f766e] to-[#042f2e] border-emerald-300/35',
                                badgeText: 'text-[#0f766e]',
                                scrim: 'linear-gradient(to top, #042827 0%, rgba(17, 94, 89, 0.95) 40%, rgba(15, 118, 110, 0.54) 70%, rgba(15, 118, 110, 0) 100%)',
                                halo: 'radial-gradient(circle at 50% 26%, rgba(167, 243, 208, 0.42) 0%, rgba(15, 118, 110, 0) 64%)',
                            },
                            {
                                cardBg: 'bg-gradient-to-b from-[#db2777] via-[#9d174d] to-[#4c0519] border-pink-300/35',
                                badgeText: 'text-[#9d174d]',
                                scrim: 'linear-gradient(to top, #3b0416 0%, rgba(131, 24, 67, 0.95) 40%, rgba(157, 23, 77, 0.55) 70%, rgba(157, 23, 77, 0) 100%)',
                                halo: 'radial-gradient(circle at 50% 26%, rgba(251, 207, 232, 0.42) 0%, rgba(157, 23, 77, 0) 64%)',
                            },
                        ];
                        // Four jewel themes mapped so transparent PNGs use vivid Blue/Teal/Rose and JPGs seamlessly match Royal Violet
                        const jewelSequence = [0, 1, 0, 2, 3, 1, 2, 3];
                        const themeIdx = jewelSequence[idx % jewelSequence.length];
                        const theme = cardThemes[themeIdx];

                        return (
                            <button
                                key={`${ranker.name}-${idx}`}
                                type="button"
                                onClick={() => onSelectTopper?.(ranker)}
                                aria-label={`Inspect ${ranker.name} — ${ranker.rank}`}
                                className={`relative overflow-hidden shrink-0 mr-8 sm:mr-10 w-[260px] sm:w-[278px] h-[340px] sm:h-[358px] rounded-[24px] p-4 sm:p-5 text-left flex flex-col justify-between transition-all duration-300 cursor-pointer group border shadow-[0_22px_48px_-14px_rgba(46,8,84,0.28)] ${theme.cardBg} ${
                                    isTiltedRight
                                        ? 'rotate-[3.5deg] hover:rotate-0 hover:-translate-y-1.5'
                                        : 'translate-y-8 sm:translate-y-10 -rotate-[3.5deg] hover:rotate-0 hover:translate-y-6'
                                }`}
                            >
                                {/* Bright Studio Aura Behind Portrait */}
                                <div
                                    className="pointer-events-none absolute inset-0"
                                    style={{ background: theme.halo }}
                                    aria-hidden="true"
                                />

                                {/* Full-Bleed Topper Portrait Image */}
                                {portraitSrc && (
                                    <img
                                        src={portraitSrc}
                                        alt={ranker.name}
                                        decoding="async"
                                        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-500 z-[1]"
                                    />
                                )}

                                {/* Bottom-Up Multi-Stop Jewel Gradient Overlay for Crisp Readability */}
                                <div
                                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] z-10"
                                    style={{ background: theme.scrim }}
                                    aria-hidden="true"
                                />

                                {/* Top-Right Clean Exam Pill */}
                                <div className="relative z-20 w-full flex justify-end">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/95 ${theme.badgeText} text-xs font-bold shadow-md truncate max-w-[145px]`}>
                                        {ranker.examLabel} {ranker.year}
                                    </span>
                                </div>

                                {/* Data Block Overlaid Crisp Over Bottom Gradient */}
                                <div className="relative z-20 w-full mt-auto pt-3 flex flex-col items-start gap-1.5">
                                    <div className="text-[30px] sm:text-[34px] font-black leading-none text-white tracking-tight">
                                        {ranker.rank}
                                    </div>
                                    <div className="text-sm font-bold text-purple-100 leading-snug">
                                        {ranker.name} • {ranker.college}
                                    </div>
                                    <p className="text-[13px] text-purple-100/95 font-normal leading-[1.45] line-clamp-2 m-0">
                                        {ranker.quote || `${ranker.score} — ${ranker.classroomMode || ranker.batch}`}
                                    </p>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
