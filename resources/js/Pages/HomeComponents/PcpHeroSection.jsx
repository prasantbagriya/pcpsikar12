// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles, TrendingUp, Trophy, BookOpen, Clock, Target, CheckCircle2, Star } from 'lucide-react';

export default function PcpHeroSection() {
    // Dynamic Typewriter Phrases - Short & Punchy so it stays strictly on ONE LINE
    const typingPhrases = [
        "Vision.",
        "Discipline.",
        "AIR 1 NEET.",
        "AIR 225 JEE.",
        "Excellence."
    ];

    const [phraseIndex, setPhraseIndex] = useState(0);
    const [currentText, setCurrentText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const fullText = typingPhrases[phraseIndex];
        const typingSpeed = isDeleting ? 35 : 75;

        const timer = setTimeout(() => {
            if (!isDeleting) {
                setCurrentText(fullText.substring(0, currentText.length + 1));
                if (currentText.length + 1 === fullText.length) {
                    setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                setCurrentText(fullText.substring(0, currentText.length - 1));
                if (currentText.length - 1 === 0) {
                    setIsDeleting(false);
                    setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(timer);
    }, [currentText, isDeleting, phraseIndex]);

    // BACKGROUND: 3 ROWS OF STYLED IMAGE CARDS (CIRCLES & ROUNDED-2XL WITH GLASS BADGES)
    // User Request: "jo image vala section tha na us me image card ki jo style hai us me sab me hi background me chalana hai aor 3 room me chale ga"
    const bgRow1 = [
        { title: "Devesh Joshi", badge: "AIR 1 NEET (720/720)", image: "/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg", isCircle: false },
        { title: "Vivek Gupta", badge: "AIR 225 JEE Adv", image: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg", isCircle: true },
        { title: "PCP Campus", badge: "100+ Acres Hub", image: "/uploads/pcp/pcp_sikar_campus_square.png", isCircle: false },
        { title: "Saurabh Agarwal", badge: "AIR 87 AIIMS", image: "/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg", isCircle: true },
        { title: "Vikas Dhakharwal", badge: "AIR 779 IIT Kanpur", image: "/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg", isCircle: false }
    ];

    const bgRow2 = [
        { title: "Navdeep Mann", badge: "AIR 469 IIT Delhi", image: "/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg", isCircle: false },
        { title: "Smart Classes", badge: "Digital AI Desks", image: "/uploads/pcp/pcp_classroom_smart_board.png", isCircle: true },
        { title: "Nikhil", badge: "99.9478 %tile JEE", image: "/uploads/pcp/theme_toppers/nikhil_jeemain.jpg", isCircle: true },
        { title: "Braj Kishor", badge: "AIR 677 IIT-R", image: "/uploads/pcp/theme_toppers/braj_kishor_air677.jpg", isCircle: false },
        { title: "Doubt Counters", badge: "12-Hr Faculty Desks", image: "/uploads/pcp/pcp_doubt_counter_mentoring.png", isCircle: false }
    ];

    const bgRow3 = [
        { title: "Rahul Kumawat", badge: "Top Percentile JEE", image: "/uploads/pcp/theme_toppers/rahul_kumawat_jeemain.jpg", isCircle: true },
        { title: "Devesh AIIMS", badge: "AIIMS New Delhi", image: "/uploads/pcp/theme_toppers/devesh_joshi.jpg", isCircle: false },
        { title: "Vivek IIT-B", badge: "IIT Bombay Ranker", image: "/uploads/pcp/theme_toppers/vivek_gupta.jpg", isCircle: true },
        { title: "Hostel Life", badge: "Disciplined Routine", image: "/uploads/pcp/pcp_hostel_study_room.png", isCircle: false },
        { title: "Saurabh AIIMS", badge: "Classroom Ranker", image: "/uploads/pcp/theme_toppers/saurabh_agarwal.jpg", isCircle: true }
    ];

    // SEQUENTIAL WAVE ACHIEVEMENT STEPPER (0 -> 1 -> 2 -> 3 -> 4 -> 5)
    // Continuous automatic cycle: "apne aap chal na cahye na" (Faster cadence: 1.4s per step)
    const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % 6);
        }, 1400); // 1.4s fast smooth auto-advancing loop
        return () => clearInterval(interval);
    }, []);

    // 6 MILESTONES ALONG THE WAVE
    // Desktop SVG viewBox: 0 0 840 400
    const waveMilestones = [
        {
            id: 0,
            x: 60,
            y: 275,
            isPeak: false, // Trough / Down
            title: "Foundation Class 9-10",
            tag: "Base Setup",
            subtitle: "NCERT Groundwork & Science Foundation",
            thumb: null,
            icon: "foundation"
        },
        {
            id: 1,
            x: 200,
            y: 130,
            isPeak: true, // Peak / Up
            title: "AIR 779 IIT Kanpur",
            tag: "JEE Advanced",
            subtitle: "Vikas Dhakharwal • PCP Classroom",
            thumb: "/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
            icon: "topper"
        },
        {
            id: 2,
            x: 345,
            y: 275,
            isPeak: false, // Trough / Down
            title: "12-Hr Faculty Doubt Desks",
            tag: "Personal Counters",
            subtitle: "Continuous 1-on-1 Doubt Solving (8am - 8pm)",
            thumb: null,
            icon: "clock"
        },
        {
            id: 3,
            x: 490,
            y: 130,
            isPeak: true, // Peak / Up
            title: "AIR 225 IIT Bombay",
            tag: "JEE Topper",
            subtitle: "Vivek Gupta • 99.99 Percentile",
            thumb: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
            icon: "topper"
        },
        {
            id: 4,
            x: 630,
            y: 275,
            isPeak: false, // Trough / Down
            title: "1,000+ Real Mocks",
            tag: "DPP & Test Series",
            subtitle: "Weekly All-India NCERT Standard Mocks",
            thumb: null,
            icon: "target"
        },
        {
            id: 5,
            x: 765,
            y: 95,
            isPeak: true, // Apex Peak / Up
            title: "AIR 1 NEET (720/720)",
            tag: "Historic AIR 1",
            subtitle: "Devesh Joshi • AIIMS New Delhi",
            thumb: "/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
            isApex: true,
            icon: "trophy"
        }
    ];

    const currentMilestone = waveMilestones[activeStep] || waveMilestones[0];

    // Progressive Journey Wave Paths that literally BUILD FORWARD step by step
    // User Request: "yahi same chage us ke side me same tarike se destopm me dik ni cahye aage se aage bhud [build] hota rana chaye aor destiom me bhi jarni tyme me dike"
    const journeyWaveSegments = [
        "M 60 275",
        "M 60 275 C 115 275, 145 130, 200 130",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275 C 685 275, 715 95, 765 95"
    ];

    const journeyAreaSegments = [
        "M 60 275 L 60 370 L 60 370 Z",
        "M 60 275 C 115 275, 145 130, 200 130 L 200 370 L 60 370 Z",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 L 345 370 L 60 370 Z",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 L 490 370 L 60 370 Z",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275 L 630 370 L 60 370 Z",
        "M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275 C 685 275, 715 95, 765 95 L 765 370 L 60 370 Z"
    ];

    const fullRoadmapGuide = journeyWaveSegments[5];
    const activeWavePath = journeyWaveSegments[activeStep] || journeyWaveSegments[0];
    const activeAreaPath = journeyAreaSegments[activeStep] || journeyAreaSegments[0];

    return (
        <section 
            id="hero231" 
            className="relative pt-0 pb-2 sm:pb-3 lg:pb-4 bg-white text-slate-900 overflow-hidden font-sans select-none"
        >
            {/* Scoped Keyframes for Tickers, 3 Background LTR Marquee Rows & Milestone Card Transforms */}
            <style>{`
                @keyframes heroTickerGlide {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-hero-marquee {
                    display: flex;
                    width: max-content;
                    animation: heroTickerGlide 26s linear infinite;
                }
                .animate-hero-marquee:hover {
                    animation-play-state: paused;
                }

                /* 3 Background Rows Moving Left to Right */
                @keyframes bgMarqueeLTR {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0%); }
                }
                .animate-bg-row-1 {
                    display: flex;
                    width: max-content;
                    animation: bgMarqueeLTR 42s linear infinite;
                }
                .animate-bg-row-2 {
                    display: flex;
                    width: max-content;
                    animation: bgMarqueeLTR 34s linear infinite;
                }
                .animate-bg-row-3 {
                    display: flex;
                    width: max-content;
                    animation: bgMarqueeLTR 48s linear infinite;
                }

                @keyframes centerLineGlow {
                    0%, 100% { filter: drop-shadow(0 0 4px rgba(91, 64, 207, 0.45)); opacity: 0.92; }
                    50% { filter: drop-shadow(0 0 10px rgba(91, 64, 207, 0.95)); opacity: 1; }
                }
                .animate-center-glow {
                    animation: centerLineGlow 2.5s ease-in-out infinite;
                }

                @keyframes centerDashFlow {
                    0% { stroke-dashoffset: 80; }
                    100% { stroke-dashoffset: 0; }
                }
                .animate-center-dash {
                    stroke-dasharray: 8 6;
                    animation: centerDashFlow 4s linear infinite;
                }

                /* Desktop Milestone Card Transforms (Rock-Solid CSS) */
                @media (min-width: 640px) {
                    .wave-card-pos-0 { transform: translate(0%, 18%); }
                    .wave-card-pos-1 { transform: translate(-50%, -115%); }
                    .wave-card-pos-2 { transform: translate(-50%, 18%); }
                    .wave-card-pos-3 { transform: translate(-50%, -115%); }
                    .wave-card-pos-4 { transform: translate(-50%, 18%); }
                    .wave-card-pos-5 { transform: translate(-102%, -25%); }
                }
            `}</style>

            {/* BACKGROUND: 3 ROWS OF STYLED IMAGE CARDS (CIRCLES & ROUNDED-2XL) SCROLLING LEFT-TO-RIGHT WITH LOW VISIBILITY */}
            {/* User Request: "jo image vala section tha na us me image card ki jo style hai us me sab me hi background me chalana hai aor 3 room me chale ga" */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 opacity-15 sm:opacity-20 flex flex-col justify-around py-4">
                
                {/* ROW 1 (Top) */}
                <div className="w-full overflow-hidden">
                    <div className="animate-bg-row-1 flex items-center gap-4 sm:gap-6">
                        {[...bgRow1, ...bgRow1].map((item, idx) => (
                            <div 
                                key={`r1-${idx}`} 
                                className={`relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-2 bg-slate-900 shadow-sm ${
                                    item.isCircle ? 'rounded-full border-[#280063]/70' : 'rounded-2xl border-purple-300/80'
                                }`}
                            >
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    width="128" 
                                    height="128" 
                                    loading="lazy" 
                                    decoding="async" 
                                    className="w-full h-full object-cover grayscale contrast-110" 
                                />
                                <div className="absolute bottom-1.5 inset-x-1 text-center">
                                    <span className="inline-block px-1.5 py-0.2 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[8px] sm:text-xs font-extrabold uppercase tracking-tight border border-white/20 whitespace-nowrap">
                                        {item.badge}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ROW 2 (Middle) */}
                <div className="w-full overflow-hidden">
                    <div className="animate-bg-row-2 flex items-center gap-4 sm:gap-6">
                        {[...bgRow2, ...bgRow2].map((item, idx) => (
                            <div 
                                key={`r2-${idx}`} 
                                className={`relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-2 bg-slate-900 shadow-sm ${
                                    item.isCircle ? 'rounded-full border-[#280063]/70' : 'rounded-2xl border-purple-300/80'
                                }`}
                            >
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    width="128" 
                                    height="128" 
                                    loading="lazy" 
                                    decoding="async" 
                                    className="w-full h-full object-cover grayscale contrast-110" 
                                />
                                <div className="absolute bottom-1.5 inset-x-1 text-center">
                                    <span className="inline-block px-1.5 py-0.2 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[8px] sm:text-xs font-extrabold uppercase tracking-tight border border-white/20 whitespace-nowrap">
                                        {item.badge}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ROW 3 (Bottom) */}
                <div className="w-full overflow-hidden">
                    <div className="animate-bg-row-3 flex items-center gap-4 sm:gap-6">
                        {[...bgRow3, ...bgRow3].map((item, idx) => (
                            <div 
                                key={`r3-${idx}`} 
                                className={`relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-2 bg-slate-900 shadow-sm ${
                                    item.isCircle ? 'rounded-full border-[#280063]/70' : 'rounded-2xl border-purple-300/80'
                                }`}
                            >
                                <img 
                                    src={item.image} 
                                    alt={item.title} 
                                    width="128" 
                                    height="128" 
                                    loading="lazy" 
                                    decoding="async" 
                                    className="w-full h-full object-cover grayscale contrast-110" 
                                />
                                <div className="absolute bottom-1.5 inset-x-1 text-center">
                                    <span className="inline-block px-1.5 py-0.2 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[8px] sm:text-xs font-extrabold uppercase tracking-tight border border-white/20 whitespace-nowrap">
                                        {item.badge}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Soft gradient masks across background so text remains perfectly readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/90" />
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent" />
            </div>

            {/* FOREGROUND MAIN STAGE */}
            <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative">
                    
                    {/* 1. MAIN HERO CONTENT: Centered Presentation (Right Wave & Card hidden as per user request, data preserved) */}
                    <div className="lg:col-span-12 max-w-4xl mx-auto flex flex-col items-center text-center relative z-20">
                        
                        {/* Large Headline with Strict Single-Line Typing Effect */}
                        <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black tracking-normal text-slate-900 leading-snug sm:leading-tight mb-5">
                            <span>Rankers Built With </span>
                            <span className="inline-block whitespace-nowrap text-[#280063] underline decoration-[#280063]/30 underline-offset-8">
                                {currentText || "\u00A0"}
                                <span className="inline-block w-[3px] h-[0.85em] ml-1 bg-[#280063] animate-pulse align-middle" />
                            </span>
                        </h1>

                        {/* Sub-headline Paragraph */}
                        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed font-normal mb-8">
                            Classroom excellence powered by Prince Eduhub's 25-year academic legacy. Producing All India Rank 1 in NEET and top percentiles in JEE with continuous 12-hour faculty doubt desks and residential mentorship.
                        </p>

                        {/* Primary & Secondary Action Buttons */}
                        <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto mb-6 sm:mb-8">
                            {/* Primary Button: Apply for Admission */}
                            <a 
                                href="/category/jee-coachings" 
                                className="flex-1 sm:flex-initial relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-xl overflow-hidden bg-[#280063] border border-[#280063] text-white font-bold text-xs sm:text-sm shadow-none transition-all group cursor-pointer text-center"
                            >
                                <span className="absolute inset-0 w-full h-full bg-[#280063] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out pointer-events-none" />
                                
                                <span className="relative z-10 flex items-center justify-center gap-1 sm:gap-2">
                                    <span className="sm:hidden">Apply Admission</span>
                                    <span className="hidden sm:inline">Apply for Admission</span>
                                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                                </span>
                            </a>

                            {/* Secondary Button: Explore All Programs */}
                            <a 
                                href="#services" 
                                className="flex-1 sm:flex-initial relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl bg-slate-100 hover:bg-purple-50 text-slate-900 hover:text-[#280063] font-bold text-xs sm:text-sm transition-all border border-slate-300/80 hover:border-purple-300 shadow-none cursor-pointer text-center"
                            >
                                <span className="sm:hidden">All Programs</span>
                                <span className="hidden sm:inline">Explore All Programs</span>
                                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 shrink-0" />
                            </a>
                        </div>

                        {/* Social Proof Avatars & Reviews: Kept Below the Buttons */}
                        <div className="flex items-center justify-center gap-3.5 w-full max-w-xl mx-auto mb-1">
                            <div className="flex -space-x-2.5 overflow-hidden">
                                <img src="/uploads/pcp/theme_toppers/devesh_joshi.jpg" alt="Devesh Joshi AIR 1" width="40" height="40" loading="lazy" decoding="async" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs" />
                                <img src="/uploads/pcp/theme_toppers/vivek_gupta.jpg" alt="Vivek Gupta AIR 225" width="40" height="40" loading="lazy" decoding="async" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs" />
                                <img src="/uploads/pcp/theme_toppers/saurabh_agarwal.jpg" alt="Saurabh Agarwal AIR 87" width="40" height="40" loading="lazy" decoding="async" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs" />
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br bg-[#280063] border-2 border-white flex items-center justify-center text-white text-xs font-black shadow-2xs">
                                    AIR 1
                                </div>
                            </div>
                            <div className="text-left">
                                <p className="font-extrabold text-slate-900 text-xs sm:text-sm leading-tight whitespace-nowrap">1,000+ MBBS &amp; IIT Selections</p>
                                <p className="text-slate-500 text-xs mt-0.5 font-medium flex items-center gap-1.5 whitespace-nowrap">
                                    <span className="flex text-amber-400 gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                                        ))}
                                    </span>
                                    <span>4.6/5 Overall Rating (1,315+ Reviews)</span>
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* 2. RIGHT STAGE: Wave Line & Achievement Card (Hidden as requested, data 100% preserved) */}
                    {false && (
                    <div 
                        className="lg:col-span-7 relative z-20 flex flex-col justify-center select-none pt-4 lg:pt-0"
                    >
                        {/* ============================================================== */}
                        {/* A) DESKTOP PROGRESSIVE JOURNEY WAVE (hidden on mobile, visible on sm and up) */}
                        {/* "aage se aage build hota rehna chahiye aur desktop me bhi journey type me dikhe" */}
                        {/* ============================================================== */}
                        <div className="hidden sm:block relative w-full h-[360px] sm:h-[400px] lg:h-[420px]">
                            
                            {/* Ambient Glow behind Apex Node */}
                            <div className="absolute top-4 right-6 w-44 h-44 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute bottom-6 left-6 w-44 h-44 bg-[#280063]/10 rounded-full blur-3xl pointer-events-none" />

                            <svg 
                                className="w-full h-full overflow-visible" 
                                viewBox="0 0 840 400" 
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    <linearGradient id="waveLineGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#059669" />
                                        <stop offset="25%" stopColor="#280063" />
                                        <stop offset="55%" stopColor="#280063" />
                                        <stop offset="85%" stopColor="#280063" />
                                        <stop offset="100%" stopColor="#FFCC00" />
                                    </linearGradient>

                                    <linearGradient id="waveAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="#280063" stopOpacity="0.10" />
                                        <stop offset="100%" stopColor="#280063" stopOpacity="0.00" />
                                    </linearGradient>

                                    <filter id="waveLaserGlow" x="-20%" y="-20%" width="140%" height="140%">
                                        <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#280063" floodOpacity="0.4" />
                                    </filter>
                                </defs>

                                {/* 1. Progressive Shaded Fill Area under the built path */}
                                <path d={activeAreaPath} fill="url(#waveAreaGrad)" className="transition-all duration-700 ease-out" />

                                {/* 2. Reference Grid Levels */}
                                <path 
                                    d="M 40 275 L 800 275 M 40 195 L 800 195 M 40 130 L 800 130" 
                                    fill="none" 
                                    stroke="#e2e8f0" 
                                    strokeWidth="1" 
                                    strokeDasharray="4 4" 
                                    opacity="0.45" 
                                />

                                {/* 3. Complete Roadmap Guide Path (Subtle Dashed Track showing future path) */}
                                <path 
                                    d={fullRoadmapGuide} 
                                    fill="none" 
                                    stroke="#cbd5e1" 
                                    strokeWidth="2" 
                                    strokeDasharray="4 4" 
                                    opacity="0.55" 
                                />

                                {/* 4. Active Progressive Journey Wave Path (BUILDS FORWARD as milestones advance) */}
                                <path 
                                    d={activeWavePath} 
                                    fill="none" 
                                    stroke="url(#waveLineGrad)" 
                                    strokeWidth="4" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    className="animate-center-glow transition-all duration-700 ease-out" 
                                    filter="url(#waveLaserGlow)"
                                />

                                {/* 5. Pulsing White Core on the Active Path */}
                                <path 
                                    d={activeWavePath} 
                                    fill="none" 
                                    stroke="#ffffff" 
                                    strokeWidth="2" 
                                    strokeLinecap="round" 
                                    strokeLinejoin="round" 
                                    className="animate-center-dash opacity-95 transition-all duration-700 ease-out"
                                />

                                {/* 6. Continuous Traveling Comet Particle along the Wave Roadmap */}
                                <g>
                                    <circle r="14" fill="#280063" opacity="0.30">
                                        <animateMotion path={fullRoadmapGuide} dur="4.8s" repeatCount="indefinite" />
                                    </circle>
                                    <circle r="5.5" fill="#FFCC00" stroke="#ffffff" strokeWidth="2.5" filter="url(#waveLaserGlow)">
                                        <animateMotion path={fullRoadmapGuide} dur="4.8s" repeatCount="indefinite" />
                                    </circle>
                                </g>

                                {/* 7. Milestone Checkpoints along the Journey */}
                                {waveMilestones.map((node) => {
                                    const isActive = activeStep === node.id;
                                    const isCompleted = node.id < activeStep;
                                    const isFuture = node.id > activeStep;

                                    return (
                                        <g key={node.id} className="cursor-pointer" onClick={() => setActiveStep(node.id)}>
                                            {/* Active Expanding Ping Ring */}
                                            {isActive && (
                                                <circle 
                                                    cx={node.x} 
                                                    cy={node.y} 
                                                    r={node.isApex ? "22" : "18"} 
                                                    className="animate-ping opacity-45" 
                                                    fill={node.isApex ? "#FFCC00" : "#280063"} 
                                                />
                                            )}

                                            {/* Outer Ring */}
                                            <circle 
                                                cx={node.x} 
                                                cy={node.y} 
                                                r={isActive ? (node.isApex ? "14" : "12") : isCompleted ? "9" : "7"} 
                                                fill={isActive ? (node.isApex ? "#FFCC00" : "#280063") : isCompleted ? "#280063" : "#ffffff"} 
                                                stroke={isActive ? (node.isApex ? "#ffffff" : "#280063") : isCompleted ? "#ffffff" : "#94a3b8"} 
                                                strokeWidth={isActive ? "3.5" : "2"} 
                                                className="transition-all duration-300"
                                            />

                                            {/* Inner Core */}
                                            <circle 
                                                cx={node.x} 
                                                cy={node.y} 
                                                r={isActive ? "5" : isCompleted ? "3" : "2.5"} 
                                                fill={isActive ? "#ffffff" : isCompleted ? "#ffffff" : "#cbd5e1"} 
                                                className="transition-all duration-300"
                                            />
                                        </g>
                                    );
                                })}
                            </svg>

                            {/* Desktop Single-Focus Achievement Card (Hidden as per user request, data preserved) */}
                            {false && waveMilestones.map((node) => {
                                const isActive = activeStep === node.id;
                                const isPeak = node.isPeak;

                                return (
                                    <div
                                        key={node.id}
                                        onClick={() => setActiveStep(node.id)}
                                        className={`wave-card-pos-${node.id} absolute z-30 transition-all duration-500 ease-out cursor-pointer ${
                                            isActive 
                                                ? 'opacity-100 pointer-events-auto scale-100' 
                                                : 'opacity-0 pointer-events-none scale-90'
                                        }`}
                                        style={{
                                            left: `${(node.x / 840) * 100}%`,
                                            top: `${(node.y / 400) * 100}%`
                                        }}
                                    >
                                        <div className={`flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl border shadow-lg whitespace-nowrap transition-all ${
                                            node.isApex 
                                                ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-amber-300 shadow-amber-300/40 ring-2 ring-amber-400/50' 
                                                : 'bg-white border-[#280063] text-[#280063] shadow-purple-500/25 ring-2 ring-[#280063]/30'
                                        }`}>
                                            {node.thumb ? (
                                                <img 
                                                    src={node.thumb} 
                                                    alt={node.title} 
                                                    width="44" 
                                                    height="44" 
                                                    loading="lazy" 
                                                    decoding="async" 
                                                    className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover shrink-0 border-2 ${
                                                        node.isApex ? 'border-white' : 'border-[#280063]'
                                                    }`} 
                                                />
                                            ) : (
                                                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full shrink-0 flex items-center justify-center ${
                                                    node.isApex ? 'bg-white/20 text-white' : 'bg-[#280063] text-white'
                                                }`}>
                                                    {node.icon === 'foundation' && <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />}
                                                    {node.icon === 'clock' && <Clock className="w-4 h-4 sm:w-5 sm:h-5" />}
                                                    {node.icon === 'target' && <Target className="w-4 h-4 sm:w-5 sm:h-5" />}
                                                    {node.icon === 'trophy' && <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300" />}
                                                </div>
                                            )}

                                            <div className="text-left whitespace-nowrap">
                                                <div className="flex items-center gap-1.5">
                                                    <span className={`px-1.5 py-0.2 rounded text-xs sm:text-xs font-black uppercase tracking-wider ${
                                                        node.isApex ? 'bg-white text-amber-700' : 'bg-[#280063] text-white'
                                                    }`}>
                                                        {node.tag}
                                                    </span>
                                                    <span className={`text-xs sm:text-xs font-semibold ${
                                                        node.isApex ? 'text-white/80' : 'text-slate-400'
                                                    }`}>
                                                        Journey Milestone {node.id + 1}/6
                                                    </span>
                                                </div>
                                                <p className={`font-black text-xs sm:text-sm leading-tight mt-0.5 ${
                                                    node.isApex ? 'text-white' : 'text-slate-900'
                                                }`}>
                                                    {node.title}
                                                </p>
                                                <p className={`text-xs sm:text-xs font-medium leading-tight mt-0.5 ${
                                                    node.isApex ? 'text-white/90' : 'text-slate-500'
                                                }`}>
                                                    {node.subtitle}
                                                </p>
                                            </div>

                                            {node.isApex && (
                                                <Sparkles className="w-4 h-4 text-amber-200 animate-spin shrink-0 hidden sm:block" />
                                            )}
                                        </div>

                                        {/* Dynamic Pointer Stem pointing straight to the wave node */}
                                        <div 
                                            className={`w-2.5 h-2.5 mx-auto rotate-45 border-r border-b ${
                                                isPeak && node.id !== 5
                                                    ? '-mt-1' 
                                                    : !isPeak 
                                                    ? '-mb-1 order-first' 
                                                    : 'hidden'
                                            } ${
                                                node.isApex ? 'bg-amber-500 border-amber-300' : 'bg-white border-[#280063]'
                                            }`} 
                                        />
                                    </div>
                                );
                            })}

                        </div>

                        {/* ============================================================== */}
                        {/* B) MOBILE WAVE SHOWCASE (< sm screens): ONLY HIGHLIGHTED NODE  */}
                        {/* User Request: "mobile me pura chat nahi dike ga sat me jis per hight hoga vahi aaye ga weve me" */}
                        {/* ============================================================== */}
                        <div className="sm:hidden relative w-full h-[250px] flex flex-col justify-center items-center overflow-visible my-1">
                            
                            {/* Dynamic SVG Wave Canvas for Mobile */}
                            <svg 
                                className="w-full h-full overflow-visible" 
                                viewBox="0 0 360 220" 
                                preserveAspectRatio="none"
                            >
                                <defs>
                                    <linearGradient id="mobileWaveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#059669" />
                                        <stop offset="50%" stopColor="#280063" />
                                        <stop offset="100%" stopColor="#FFCC00" />
                                    </linearGradient>
                                </defs>

                                {/* Wave Line: Rises UP if active milestone is Peak, Dips DOWN if active milestone is Trough */}
                                {currentMilestone.isPeak ? (
                                    // Upper Peak Wave Path: Crest at (180, 95)
                                    <path 
                                        d="M 10 160 Q 90 160 130 130 Q 180 85 230 130 Q 270 160 350 160" 
                                        fill="none" 
                                        stroke="url(#mobileWaveGrad)" 
                                        strokeWidth="4" 
                                        strokeLinecap="round" 
                                        className="animate-center-glow"
                                    />
                                ) : (
                                    // Lower Trough Wave Path: Dip at (180, 125)
                                    <path 
                                        d="M 10 70 Q 90 70 130 100 Q 180 145 230 100 Q 270 70 350 70" 
                                        fill="none" 
                                        stroke="url(#mobileWaveGrad)" 
                                        strokeWidth="4" 
                                        strokeLinecap="round" 
                                        className="animate-center-glow"
                                    />
                                )}

                                {/* Animated White Dashed Light Pulse on Mobile Wave */}
                                {currentMilestone.isPeak ? (
                                    <path 
                                        d="M 10 160 Q 90 160 130 130 Q 180 85 230 130 Q 270 160 350 160" 
                                        fill="none" 
                                        stroke="#ffffff" 
                                        strokeWidth="2.2" 
                                        strokeLinecap="round" 
                                        className="animate-center-dash opacity-90"
                                    />
                                ) : (
                                    <path 
                                        d="M 10 70 Q 90 70 130 100 Q 180 145 230 100 Q 270 70 350 70" 
                                        fill="none" 
                                        stroke="#ffffff" 
                                        strokeWidth="2.2" 
                                        strokeLinecap="round" 
                                        className="animate-center-dash opacity-90"
                                    />
                                )}

                                {/* Single Enlarged Highlighted Node Circle ("jis per highlight hoga vahi aayega wave me") */}
                                <g>
                                    <circle 
                                        cx="180" 
                                        cy={currentMilestone.isPeak ? 88 : 142} 
                                        r="20" 
                                        className="animate-ping opacity-35" 
                                        fill={currentMilestone.isApex ? "#FFCC00" : "#280063"} 
                                    />
                                    <circle 
                                        cx="180" 
                                        cy={currentMilestone.isPeak ? 88 : 142} 
                                        r="12" 
                                        fill={currentMilestone.isApex ? "#FFCC00" : "#280063"} 
                                        stroke="#ffffff" 
                                        strokeWidth="3.5" 
                                        className="transition-all duration-300"
                                    />
                                    <circle 
                                        cx="180" 
                                        cy={currentMilestone.isPeak ? 88 : 142} 
                                        r="4.5" 
                                        fill="#ffffff" 
                                    />
                                </g>
                            </svg>

                            {/* Single Highlighted Achievement Card on Mobile (Hidden as per user request, data preserved) */}
                            {false && (
                            <div 
                                className="absolute z-30 transition-all duration-500 ease-out cursor-pointer w-[92%] max-w-[320px]"
                                style={{
                                    left: "50%",
                                    top: currentMilestone.isPeak ? "78px" : "150px",
                                    transform: currentMilestone.isPeak ? "translate(-50%, -105%)" : "translate(-50%, 15%)"
                                }}
                            >
                                <div className={`flex items-center gap-3 px-3 py-2 rounded-2xl border shadow-lg transition-all ${
                                    currentMilestone.isApex 
                                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white border-amber-300 shadow-amber-300/40' 
                                        : 'bg-white border-[#280063] text-[#280063] shadow-purple-500/20'
                                }`}>
                                    {currentMilestone.thumb ? (
                                        <img 
                                            src={currentMilestone.thumb} 
                                            alt={currentMilestone.title} 
                                            width="40" 
                                            height="40" 
                                            loading="lazy" 
                                            decoding="async" 
                                            className={`w-10 h-10 rounded-full object-cover shrink-0 border-2 ${
                                                currentMilestone.isApex ? 'border-white' : 'border-[#280063]'
                                            }`} 
                                        />
                                    ) : (
                                        <div className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center ${
                                            currentMilestone.isApex ? 'bg-white/20 text-white' : 'bg-[#280063] text-white'
                                        }`}>
                                            {currentMilestone.icon === 'foundation' && <BookOpen className="w-4 h-4" />}
                                            {currentMilestone.icon === 'clock' && <Clock className="w-4 h-4" />}
                                            {currentMilestone.icon === 'target' && <Target className="w-4 h-4" />}
                                            {currentMilestone.icon === 'trophy' && <Trophy className="w-4 h-4 text-amber-300" />}
                                        </div>
                                    )}

                                    <div className="text-left flex-1 min-w-0">
                                        <div className="flex items-center gap-1.5">
                                            <span className={`px-1.5 py-0.2 rounded text-xs font-black uppercase tracking-wider ${
                                                currentMilestone.isApex ? 'bg-white text-amber-700' : 'bg-[#280063] text-white'
                                            }`}>
                                                {currentMilestone.tag}
                                            </span>
                                            <span className={`text-xs font-semibold ${
                                                currentMilestone.isApex ? 'text-white/80' : 'text-slate-400'
                                            }`}>
                                                Step {currentMilestone.id + 1} of 6
                                            </span>
                                        </div>
                                        <p className={`font-black text-xs leading-tight mt-0.5 truncate ${
                                            currentMilestone.isApex ? 'text-white' : 'text-slate-900'
                                        }`}>
                                            {currentMilestone.title}
                                        </p>
                                        <p className={`text-xs font-medium leading-tight mt-0.5 truncate ${
                                            currentMilestone.isApex ? 'text-white/90' : 'text-slate-500'
                                        }`}>
                                            {currentMilestone.subtitle}
                                        </p>
                                    </div>

                                    {currentMilestone.isApex && (
                                        <Sparkles className="w-4 h-4 text-amber-200 animate-spin shrink-0" />
                                    )}
                                </div>

                                {/* Pointer stem pointing towards the active node */}
                                <div 
                                    className={`w-2.5 h-2.5 mx-auto rotate-45 border-r border-b ${
                                        currentMilestone.isPeak ? '-mt-1' : '-mb-1 order-first'
                                    } ${
                                        currentMilestone.isApex ? 'bg-amber-500 border-amber-300' : 'bg-white border-[#280063]'
                                    }`} 
                                />
                            </div>
                            )}

                        </div>

                    </div>
                    )}

                </div>

            </div>

        </section>
    );
}