// @ts-nocheck
import React, { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

/**
 * Quorum-inspired "Five engagements, start to finish" sticky stacking card deck
 * styled cleanly in PCP Sikar's Royal Purple, Crisp White, and Soft Lavender theme.
 */
export default function QuorumStickySection({
    id = 'five-engagements',
    eyebrow = null,
    heading = 'Five milestones, start to finish.',
    subtitle = 'Each outcome closed on verifiable classroom numbers before the session began. The preparation, the figure, and the proof behind it—one milestone at a time.',
    ctaLabel = 'Explore yearwise results',
    ctaHref = '#yearwise-highlights',
    bgClass = 'bg-white',
    bgStyle = undefined,
    cardBgClass = 'bg-white',
    items = [],
    onZoom = null,
}) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    const cardRefs = useRef([]);
    const [cardStates, setCardStates] = useState([]);

    useEffect(() => {
        if (!items || items.length === 0) return;

        let rafId = null;

        const computeTransforms = () => {
            if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                setCardStates(items.map(() => ({ scale: 1, contentOpacity: 1 })));
                return;
            }

            const stickyBaseTop = 92;
            const stepOffset = 18;

            const next = items.map((_, idx) => {
                const currentEl = cardRefs.current[idx];
                const nextEl = cardRefs.current[idx + 1];

                if (!currentEl || !nextEl) {
                    return { scale: 1, contentOpacity: 1 };
                }

                const curRect = currentEl.getBoundingClientRect();
                const nextRect = nextEl.getBoundingClientRect();

                const targetNextTop = stickyBaseTop + (idx + 1) * stepOffset;
                const overlapWindow = Math.max(240, curRect.height * 0.72);
                const distanceToPin = nextRect.top - targetNextTop;

                // Progress 0 = next card below; Progress 1 = next card covers current card
                const rawProgress = 1 - Math.max(0, Math.min(1, distanceToPin / overlapWindow));
                const scale = Number((1 - rawProgress * 0.085).toFixed(4));
                const contentOpacity = Number((1 - rawProgress * 0.68).toFixed(3));

                return { scale, contentOpacity };
            });

            setCardStates(next);
        };

        const onScroll = () => {
            if (rafId) return;
            rafId = window.requestAnimationFrame(() => {
                rafId = null;
                computeTransforms();
            });
        };

        computeTransforms();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [items]);

    if (!items || items.length === 0) return null;

    const isAnchorLink = ctaHref && ctaHref.startsWith('#');

    return (
        <section
            id={id}
            style={bgStyle}
            className={`py-12 sm:py-20 ${bgClass} overflow-x-clip no-contain scroll-mt-16`}
        >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                    {/* Left Pinned Sticky Intro Column (Outfit Home Page Typography) */}
                    <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
                        {eyebrow && (
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium border border-[#D8CCFC]">
                                <span>{eyebrow}</span>
                            </div>
                        )}

                        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight m-0">
                            {heading}
                        </h2>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-md m-0">
                            {subtitle}
                        </p>

                        {ctaHref && (
                            <div className="pt-1">
                                {isAnchorLink ? (
                                    <a
                                        href={ctaHref}
                                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#280063] hover:text-[#280063] transition-colors no-underline group"
                                    >
                                        <span>{ctaLabel}</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </a>
                                ) : (
                                    <Link
                                        href={`${basePath}${ctaHref}`}
                                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#280063] hover:text-[#280063] transition-colors no-underline group"
                                    >
                                        <span>{ctaLabel}</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right Scroll-Scaled Sticky Stacking Deck */}
                    <div className="lg:col-span-7">
                        <ol className="list-none p-0 m-0 space-y-8 sm:space-y-12 pb-6">
                            {items.map((item, idx) => {
                                const anim = cardStates[idx] || { scale: 1, contentOpacity: 1 };
                                const stickyTopPx = 92 + idx * 18;
                                const isInternalRoute = item.linkHref && item.linkHref.startsWith('/');
                                const isAnchor = item.linkHref && item.linkHref.startsWith('#');

                                return (
                                    <li
                                        key={`${item.title}-${idx}`}
                                        ref={(el) => { cardRefs.current[idx] = el; }}
                                        style={{ top: `${stickyTopPx}px` }}
                                        className="lg:sticky"
                                    >
                                        <div
                                            style={{
                                                transform: `translate3d(0,0,0) scale(${anim.scale})`,
                                                transformOrigin: 'center top',
                                            }}
                                            className={`rounded-3xl ${cardBgClass} border border-purple-200/60 shadow-[0_14px_44px_-12px_rgba(46,8,84,0.14)] p-6 sm:p-8 transition-shadow duration-300 hover:shadow-[0_22px_54px_-10px_rgba(46,8,84,0.2)]`}
                                        >
                                            <div style={{ opacity: anim.contentOpacity }}>
                                                {/* Row 1: Category Pill Left + Index / Year Right */}
                                                <div className="flex items-center justify-between gap-3">
                                                    <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#E0DCFF] border border-[#D8CCFC] text-[13px] font-medium text-[#280063]">
                                                        {item.category}
                                                    </span>
                                                    <span className="text-[13px] font-medium text-slate-600 tabular-nums">
                                                        {item.indexLabel || `0${idx + 1}`}
                                                    </span>
                                                </div>

                                                {/* Card Headline & Summary */}
                                                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-4 mb-2 leading-snug">
                                                    {item.title}
                                                </h3>
                                                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal m-0 max-w-2xl">
                                                    {item.summary}
                                                </p>

                                                {/* Divided Metric Row: Huge Left Figure + Right Link */}
                                                <div className="mt-5 pt-4 border-t border-purple-100 flex flex-wrap items-end justify-between gap-4">
                                                    <div>
                                                        <div className="text-3xl sm:text-4xl font-black tracking-tight text-[#280063] tabular-nums leading-none">
                                                            {item.metric}
                                                        </div>
                                                        <div className="text-xs font-semibold text-slate-600 mt-1.5">
                                                            {item.metricLabel}
                                                        </div>
                                                    </div>

                                                    {item.onAction ? (
                                                        <button
                                                            type="button"
                                                            onClick={item.onAction}
                                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#280063] hover:text-[#280063] transition-colors cursor-pointer group"
                                                        >
                                                            <span>{item.linkLabel || 'Read the case'}</span>
                                                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                                        </button>
                                                    ) : isInternalRoute ? (
                                                        <Link
                                                            href={`${basePath}${item.linkHref}`}
                                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#280063] hover:text-[#280063] transition-colors no-underline group"
                                                        >
                                                            <span>{item.linkLabel || 'Explore record'}</span>
                                                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                                        </Link>
                                                    ) : isAnchor ? (
                                                        <a
                                                            href={item.linkHref}
                                                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#280063] hover:text-[#280063] transition-colors no-underline group"
                                                        >
                                                            <span>{item.linkLabel || 'View details'}</span>
                                                            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                                        </a>
                                                    ) : null}
                                                </div>

                                                {/* Bottom Rounded Proof Visual */}
                                                {item.image && (
                                                    <div
                                                        onClick={() => onZoom && onZoom({ src: item.image, title: item.title })}
                                                        className={`mt-5 rounded-2xl overflow-hidden bg-[#E0DCFF] ${
                                                            item.isPoster ? 'p-2' : ''
                                                        } ${onZoom ? 'cursor-zoom-in group' : ''}`}
                                                    >
                                                        <div
                                                            className={`w-full overflow-hidden rounded-xl ${
                                                                item.isPoster
                                                                    ? 'bg-white aspect-[16/8] flex items-center justify-center'
                                                                    : 'aspect-[16/9]'
                                                            }`}
                                                        >
                                                            <img
                                                                src={item.image}
                                                                alt={item.imageAlt || item.title}
                                                                className={`w-full h-full ${
                                                                    item.isPoster ? 'object-contain' : 'object-cover'
                                                                } transition-transform duration-700 ${
                                                                    onZoom ? 'group-hover:scale-[1.02]' : ''
                                                                }`}
                                                                loading="lazy"
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
}
