// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';

export function parseCounterStat(rawValue) {
    const str = String(rawValue ?? '').trim();
    const match = str.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
    if (!match) {
        return { isNumeric: false, prefix: '', end: 0, postfix: str };
    }
    const end = parseInt(match[2].replace(/,/g, ''), 10);
    return {
        isNumeric: Number.isFinite(end),
        prefix: match[1] || '',
        end,
        postfix: match[3] || '',
    };
}

export function CounterItem({ end, duration = 1800, prefix = '', postfix = '', label, subtitle = '' }) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        let rafId = null;
        let triggered = false;
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !triggered) {
                triggered = true;
                setHasAnimated(true);
                observer.disconnect();
                let startTimestamp = null;
                const step = (timestamp) => {
                    if (!startTimestamp) startTimestamp = timestamp;
                    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                    const ease = 1 - Math.pow(1 - progress, 4);
                    setCount(Math.floor(ease * end));
                    if (progress < 1) {
                        rafId = window.requestAnimationFrame(step);
                    } else {
                        setCount(end);
                    }
                };
                rafId = window.requestAnimationFrame(step);
            }
        }, { threshold: 0.15 });

        if (ref.current) observer.observe(ref.current);
        return () => {
            observer.disconnect();
            if (rafId !== null) window.cancelAnimationFrame(rafId);
        };
    }, [end, duration]);

    return (
        <div ref={ref} className="flex flex-col text-left group">
            <div className="text-[26px] sm:text-4xl lg:text-[46px] font-black text-white tracking-tight leading-none whitespace-nowrap tabular-nums group-hover:text-[#FFCC00] transition-colors">
                {prefix && <span className="text-[#FFCC00]">{prefix}</span>}
                <span>{hasAnimated ? count.toLocaleString('en-IN') : end.toLocaleString('en-IN')}</span>
                {postfix && <span className="text-[#FFCC00]">{postfix}</span>}
            </div>
            <div className="text-sm font-semibold text-white mt-1.5 sm:mt-2">
                {label}
            </div>
            {subtitle && (
                <div className="text-[13px] text-[#E0DCFF] font-normal mt-0.5">
                    {subtitle}
                </div>
            )}
        </div>
    );
}

export default function PcpStatsBanner() {
    return (
        <section 
            id="stats-banner" 
            className="w-full bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] py-6 sm:py-7 lg:py-8 text-white relative overflow-hidden select-none border-y border-purple-900/50 shadow-md"
            aria-label="Our Impact in Numbers"
        >
            {/* Subtle Ambient Decorative Glows */}
            <div className="absolute -top-16 left-1/4 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 right-1/4 w-72 h-72 bg-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* 1. TOP ROW: Title on Left, Description on Right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 items-center mb-4 sm:mb-5">
                    
                    {/* Left: Heading with Brand Colors */}
                    <div className="lg:col-span-6 text-left">
                        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-white tracking-tight leading-[1.15]">
                            Our Impact <span className="text-[#FFCC00] font-bold">in Numbers</span>
                        </h2>
                    </div>

                    {/* Right: Description text */}
                    <div className="lg:col-span-6 text-left">
                        <p className="text-xs sm:text-[13.5px] text-white font-normal leading-relaxed max-w-xl">
                            Our commitment to academic discipline and 12-hour continuous faculty doubt desks drives measurable results, building India’s top medical &amp; engineering rankers.
                        </p>
                    </div>

                </div>

                {/* 2. BOTTOM ROW: 4 Clean Bold Counters in a Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 lg:gap-8 pt-4 sm:pt-5 border-t border-purple-400/20">
                    
                    {/* Col 1 */}
                    <CounterItem 
                        end={10} 
                        postfix="K+" 
                        label="Selections in NEET" 
                        subtitle="Future Doctors Produced" 
                    />

                    {/* Col 2 */}
                    <CounterItem 
                        end={5} 
                        postfix="K+" 
                        label="Selections in JEE" 
                        subtitle="IIT & NIT Ranks" 
                    />

                    {/* Col 3 */}
                    <CounterItem 
                        end={1000} 
                        postfix="+" 
                        label="MBBS & IIT Annual" 
                        subtitle="Selections Every Year" 
                    />

                    {/* Col 4 */}
                    <CounterItem 
                        prefix="₹" 
                        end={108} 
                        postfix="+ Cr" 
                        label="P-SAT Scholarships" 
                        subtitle="Merit Talent Support" 
                    />

                </div>

            </div>
        </section>
    );
}
