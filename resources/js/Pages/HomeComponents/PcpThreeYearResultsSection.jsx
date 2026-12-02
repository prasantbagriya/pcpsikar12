// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import { 
    ChevronLeft, 
    ChevronRight, 
    CheckCircle2, 
    Download, 
    ArrowRight,
    Zap,
    Trophy,
    Award,
    TrendingUp
} from 'lucide-react';
import { Link } from '@inertiajs/react';

// ============================================================================
// OFFICIAL PCPSIKAR SLIDES & 3-YEAR TRACK RECORD DATA (5 DISTINCT CARDS)
// ============================================================================
const chromeCards = [
    {
        id: 'neet-2025',
        tabLabel: 'NEET 2025',
        stream: 'NEET',
        year: '2025',
        themeBg: 'bg-white',
        themeBorder: 'border-purple-200/90',
        badgeBg: 'bg-purple-50 text-[#280063] border-purple-200',
        badgeText: 'AIR 1 & 700+ Score Club',
        heading: 'Historic 720/720 & Top AIIMS Admissions',
        description: 'PCP Sikar set national benchmarks in NEET-UG with an absolute AIR 1 perfect score and 48+ scorers in the 700+ marks club.',
        tags: ['AIR 1 (720/720) Perfect Score', '1,150+ Premier MBBS Seats', '94.6% Selection Ratio'],
        ctaText: 'View NEET Yearwise Results',
        ctaLink: '/results/neet',
        slides: [
            {
                image: '/uploads/pcp/NEET2024.jpg',
                title: 'AIR 1 NEET-UG All-India Topper',
                subtitle: 'Devesh Joshi • 720/720 Perfect Score'
            },
            {
                image: '/uploads/pcp/Neet-2026.webp',
                title: 'RE-NEET 2026 AIR 87 AIIMS Selection',
                subtitle: 'Saurabh Agarwal • 1000+ MBBS Selections'
            },
            {
                image: '/uploads/pcp/NEETUG.webp',
                title: 'NEET-UG Medical Division Classroom',
                subtitle: 'Continuous 12-Hour Faculty Doubt Counters'
            }
        ]
    },
    {
        id: 'jee-2025',
        tabLabel: 'JEE Adv 2025',
        stream: 'JEE',
        year: '2025',
        themeBg: 'bg-white',
        themeBorder: 'border-amber-200/90',
        badgeBg: 'bg-amber-50 text-amber-900 border-amber-300',
        badgeText: 'IIT Bombay & 99.9%ile Club',
        heading: 'AIR 225 & 62+ in 99.9+ Percentile Club',
        description: 'Super-50 classroom batch produced Sikar coaching’s top rank in JEE Advanced, leading admissions into IIT Bombay & IIT Delhi.',
        tags: ['AIR 225 (IIT Bombay)', '62 in 99.9+ %tile Club', '740+ Premier IIT/NIT Seats'],
        ctaText: 'Explore JEE Advanced Ranks',
        ctaLink: '/results/jee-advanced',
        slides: [
            {
                image: '/uploads/pcp/JeeMain2026.webp',
                title: "Sikar Coaching's Topper 99.9768%tile",
                subtitle: 'Navdeep Mann • 06/11 Sikar Toppers from PCP'
            },
            {
                image: '/uploads/pcp/JeeAdv-2026.webp',
                title: 'AIR 225 in JEE Advanced Sikar Topper',
                subtitle: 'Vivek Gupta • Super-50 Classroom Batch'
            },
            {
                image: '/uploads/pcp/Olympiad.jpg',
                title: '5,669 Olympiad Medals in Rajasthan',
                subtitle: 'Highest Competitive Talent Milestone'
            }
        ]
    },
    {
        id: 'neet-2024',
        tabLabel: 'NEET 2024',
        stream: 'NEET',
        year: '2024',
        themeBg: 'bg-white',
        themeBorder: 'border-purple-200/90',
        badgeBg: 'bg-purple-50 text-[#280063] border-purple-200',
        badgeText: '980+ Govt MBBS Seats',
        heading: 'Dominating All India Top 100 Classroom Ranks',
        description: 'Continuous 12-hour faculty doubt desks and bio-test series delivered 980+ government medical seats across India in a single year.',
        tags: ['AIR 28 & AIR 64 Foundation', '37 Scorers in 695+ Club', '85%+ First-Attempt Qualified'],
        ctaText: 'View NEET Yearwise Archive',
        ctaLink: '/results/neet',
        slides: [
            {
                image: '/uploads/pcp/NEET2024.jpg',
                title: 'NEET 2024 All-India Historic Rank 1',
                subtitle: 'Devesh Joshi • 720/720 Perfect Score'
            },
            {
                image: '/uploads/pcp/Neet-2026.webp',
                title: 'Medical Admissions Across 28 States',
                subtitle: '980+ Selections in Central & State GMCs'
            }
        ]
    },
    {
        id: 'jee-2024',
        tabLabel: 'JEE Adv 2024',
        stream: 'JEE',
        year: '2024',
        themeBg: 'bg-white',
        themeBorder: 'border-amber-200/90',
        badgeBg: 'bg-amber-50 text-amber-900 border-amber-300',
        badgeText: '740+ Selections in IIT/NIT',
        heading: 'Unrivaled IIT Selection Ratio in Shekhawati',
        description: 'Rigorous daily practice papers (DPPs) and all-India CBT test series produced top percentiles in Physics, Chemistry & Mathematics.',
        tags: ['AIR 469 (IIT Delhi)', '380+ Premier NIT Admits', '100% Super-50 Batch Qualified'],
        ctaText: 'View JEE Yearwise Selections',
        ctaLink: '/results/jee-main',
        slides: [
            {
                image: '/uploads/pcp/JeeAdv-2026.webp',
                title: 'Top IIT Branch Selections from PCP',
                subtitle: 'IIT Bombay, IIT Delhi, IIT Kanpur'
            },
            {
                image: '/uploads/pcp/JeeMain2026.webp',
                title: 'Dominance in JEE Main & Advanced',
                subtitle: 'Highest Number of 99+ Percentilers'
            }
        ]
    }
];

// ============================================================================
// CARD SLIDE CAROUSEL COMPONENT (Auto-Scrolling Slides in Redlined Bottom Area)
// ============================================================================
function CardSlideCarousel({ slides }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const total = slides?.length || 0;

    useEffect(() => {
        if (total <= 1 || isHovered) return;
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % total);
        }, 3600);
        return () => clearInterval(timer);
    }, [total, isHovered]);

    if (!slides || slides.length === 0) return null;

    const prevSlide = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev - 1 + total) % total);
    };

    const nextSlide = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + 1) % total);
    };

    return (
        <div 
            className="w-full mt-4 sm:mt-5 rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden bg-slate-900 relative group select-none"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Slide Images Container with Fluid Aspect Ratio */}
            <div className="relative w-full aspect-[16/8] sm:aspect-[16/7.5] md:aspect-[16/7] overflow-hidden bg-slate-950">
                {slides.map((s, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                        <div
                            key={idx}
                            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                                isActive 
                                    ? 'opacity-100 scale-100 z-10' 
                                    : 'opacity-0 scale-98 z-0 pointer-events-none'
                            }`}
                        >
                            <img 
                                src={s.image} 
                                alt={s.title || 'PCP Sikar Slide'} 
                                className="w-full h-full object-cover object-center transform transition-transform duration-1000 group-hover:scale-102"
                                loading="lazy"
                                decoding="async"
                            />
                            {/* Rich Bottom Gradient Overlay for Legibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                            
                            {/* Slide Caption Pill Strip */}
                            <div className="absolute bottom-2.5 sm:bottom-3.5 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap items-center justify-between gap-2 text-white pointer-events-none z-10">
                                <span className="text-xs sm:text-xs font-bold bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/20 shadow-xs">
                                    {s.title}
                                </span>
                                <span className="text-xs sm:text-xs font-semibold text-amber-300 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md border border-amber-300/20">
                                    {s.subtitle}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Navigation Arrows (Visible on Hover) */}
            {total > 1 && (
                <>
                    <button
                        type="button"
                        onClick={prevSlide}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md cursor-pointer z-20 hover:scale-105 active:scale-95"
                        aria-label="Previous slide"
                    >
                        <ChevronLeft className="w-4 h-4 text-slate-900" />
                    </button>
                    <button
                        type="button"
                        onClick={nextSlide}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md cursor-pointer z-20 hover:scale-105 active:scale-95"
                        aria-label="Next slide"
                    >
                        <ChevronRight className="w-4 h-4 text-slate-900" />
                    </button>

                    {/* Pagination Indicator Dots */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-20 pointer-events-auto bg-black/40 backdrop-blur-xs px-2 py-1 rounded-full border border-white/10">
                        {slides.map((_, dotIdx) => (
                            <button
                                key={dotIdx}
                                type="button"
                                onClick={(e) => { e.stopPropagation(); setCurrentIndex(dotIdx); }}
                                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                    dotIdx === currentIndex ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/50 hover:bg-white'
                                }`}
                                aria-label={`Go to slide ${dotIdx + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

// ============================================================================
// MAIN COMPONENT: HORIZONTAL SLIDING RESULTS TRACK (Cards slide in from Right)
// ============================================================================
export default function PcpThreeYearResultsSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef(null);
    const [cardWidth, setCardWidth] = useState(840);
    const CARD_GAP = 28; // gap between sliding cards in px

    const totalCards = chromeCards.length;

    // Dynamically calculate responsive card width based on screen width
    // Ensures next card peeks from the right on tablet/desktop, and fits perfectly on mobile
    useEffect(() => {
        const calculateCardWidth = () => {
            if (containerRef.current) {
                const containerWidth = containerRef.current.offsetWidth;
                if (containerWidth < 640) {
                    // Mobile: Full width card
                    setCardWidth(containerWidth);
                } else if (containerWidth < 1024) {
                    // Tablet: Card with ~120px peek from right
                    setCardWidth(Math.min(680, containerWidth - 80));
                } else {
                    // Desktop: Wide card (~840px to 880px) with next card visible & peeking from right
                    setCardWidth(Math.min(880, Math.floor(containerWidth * 0.74)));
                }
            }
        };

        calculateCardWidth();
        window.addEventListener('resize', calculateCardWidth);
        return () => window.removeEventListener('resize', calculateCardWidth);
    }, []);

    const stepSize = cardWidth + CARD_GAP;

    const handlePrev = () => {
        setActiveIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => Math.min(totalCards - 1, prev + 1));
    };

    const handleTabClick = (idx) => {
        setActiveIndex(idx);
    };

    return (
        <section 
            id="fast" 
            className="w-full py-10 sm:py-12 lg:py-14 bg-white text-slate-900 font-sans relative select-none overflow-x-clip"
        >
            {/* Side Gradient Ambient Glows for Section Separation */}
            <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-100/30 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-100/30 rounded-full blur-[110px] pointer-events-none" />

            {/* Main Section Container */}
            <div ref={containerRef} className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* 1. SECTION HEADER: Branded PCP Sikar Selection Record Heading */}
                <div className="max-w-4xl mx-auto text-center mb-6 sm:mb-8">
                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black tracking-tight text-slate-900 leading-tight">
                        Proven Selections in{' '}
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#280063] border border-purple-200 align-middle shadow-2xs mx-1 font-bold">
                            <span className="w-5 h-5 rounded-full bg-[#280063] text-white flex items-center justify-center shrink-0">
                                <Trophy className="w-3 h-3 text-amber-300" />
                            </span>
                            <span className="tracking-wider text-sm sm:text-base font-black uppercase text-[#280063]">
                                PCP SIKAR
                            </span>
                        </span>
                        {' '}Record
                        <span className="block text-slate-900 text-xl sm:text-2xl lg:text-[30px] font-black mt-1">
                            JEE &amp; NEET in the Last 3 Years
                        </span>
                    </h2>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
                        Verifiable 3-year track record across NEET-UG and JEE Advanced, built on uncompromising academic discipline.
                    </p>

                    {/* 2. CAPSULE TABS: Highlights active card, switches horizontally without scrollbar */}
                    <div className="flex justify-center mt-5 px-2">
                        <div className="grid grid-cols-4 sm:flex sm:items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs w-full max-w-md sm:max-w-max mx-auto select-none">
                            {chromeCards.map((card, idx) => {
                                const isActive = activeIndex === idx;
                                return (
                                    <button
                                        key={card.id}
                                        type="button"
                                        onClick={() => handleTabClick(idx)}
                                        className={`px-1.5 sm:px-4 py-1.5 sm:py-1.5 rounded-full text-xs sm:text-xs text-center transition-all whitespace-nowrap cursor-pointer ${
                                            isActive
                                                ? 'bg-[#280063] text-white shadow-xs font-bold'
                                                : 'text-slate-600 hover:text-slate-900 hover:bg-purple-50/60 font-medium'
                                        }`}
                                    >
                                        <span>{card.tabLabel}</span>
                                    </button>
                                );
                            })}

                            <div className="h-4 w-px bg-slate-200 mx-1 hidden sm:block" />

                            {/* Direct Brochure Download Link in Brand Theme */}
                            <Link
                                href="/results"
                                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-purple-50 text-[#280063] hover:bg-purple-100 hover:text-[#280063] border border-purple-200/80 transition-colors whitespace-nowrap"
                            >
                                <Download className="w-3.5 h-3.5 text-[#280063]" />
                                <span>Brochure</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* 3. HORIZONTAL SLIDING VIEWPORT: Cards slide in smoothly from the right side */}
                <div className="relative w-full overflow-visible py-2">
                    <div 
                        className="flex items-stretch transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                            gap: `${CARD_GAP}px`,
                            transform: `translate3d(-${activeIndex * stepSize}px, 0, 0)`
                        }}
                    >
                        {chromeCards.map((card, idx) => {
                            const isFocused = activeIndex === idx;
                            return (
                                <div
                                    key={card.id}
                                    onClick={() => setActiveIndex(idx)}
                                    style={{ width: `${cardWidth}px` }}
                                    className={`shrink-0 rounded-2xl sm:rounded-3xl ${card.themeBg} border ${card.themeBorder} shadow-sm p-5 sm:p-6 lg:p-7 flex flex-col justify-between cursor-pointer transition-all duration-300 ${
                                        isFocused 
                                            ? 'ring-2 ring-[#280063]/40 shadow-md opacity-100 scale-100' 
                                            : 'opacity-70 hover:opacity-95 hover:scale-[1.008]'
                                    }`}
                                >
                                    {/* TOP AREA: Eyebrows, Headline, Tags & Link */}
                                    <div className="space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shadow-2xs">
                                                <span className={`px-2 py-0.5 rounded-md text-xs font-black ${card.badgeBg}`}>
                                                    {card.stream} {card.year}
                                                </span>
                                                <span className="text-slate-700 font-semibold text-xs">
                                                    {card.badgeText}
                                                </span>
                                            </div>

                                            <Link
                                                href={card.ctaLink}
                                                onClick={(e) => e.stopPropagation()}
                                                className="inline-flex items-center gap-1 text-xs font-bold text-[#280063] hover:text-[#280063] transition-colors group shrink-0"
                                            >
                                                <span>{card.ctaText}</span>
                                                <ArrowRight className="w-3.5 h-3.5 text-[#280063] transform group-hover:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>

                                        {/* Fluid Responsive Card Headline */}
                                        <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight leading-snug">
                                            {card.heading}
                                        </h3>

                                        {/* Fluid Responsive Card Description */}
                                        <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                                            {card.description}
                                        </p>

                                        {/* Tags Pill Wrap */}
                                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                            {card.tags.map((tag, tIdx) => (
                                                <span 
                                                    key={tIdx} 
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/80"
                                                >
                                                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                                                    <span>{tag}</span>
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* BOTTOM AREA: Continuous Auto-Scrolling Slide Carousel of Real PCPSIKAR Toppers */}
                                    <CardSlideCarousel slides={card.slides} />
                                </div>
                            );
                        })}
                    </div>
                </div>



            </div>
        </section>
    );
}
