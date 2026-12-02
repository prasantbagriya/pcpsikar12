// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Trophy, Award, Star, Sparkles, ArrowRight, ExternalLink, CheckCircle2, ChevronRight, Medal, GraduationCap, Stethoscope, Atom } from 'lucide-react';

export default function PcpResultsOrbitSection() {
    const [activeTab, setActiveTab] = useState('jee'); // 'jee' | 'neet'
    const [activeIndex, setActiveIndex] = useState(0);

    const toppers = [
        {
            id: 1,
            name: "Devesh Joshi",
            exam: "NEET-UG 2024",
            rank: "AIR 1",
            score: "720/720 Perfect Score",
            college: "AIIMS New Delhi Selected",
            badge: "All India Rank 1",
            stream: "neet",
            highlightLine: "Historic 720/720 Score in NEET-UG",
            story: "Devesh made history as the first classroom student from Sikar coaching history to deliver All India Rank 1 with an absolute 720/720 score in NEET. His structured daily testing and residential doubt support laid the bedrock for this milestone.",
            image: "/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
            category: "NEET-UG",
            batch: "NEET Elite Classroom"
        },
        {
            id: 2,
            name: "Vivek Gupta",
            exam: "JEE Advanced",
            rank: "AIR 225",
            score: "99.9677 %tile Club",
            college: "IIT Bombay Qualified",
            badge: "Sikar Coaching Topper",
            stream: "jee",
            highlightLine: "Top Rank Among All Sikar Coachings",
            story: "Vivek secured AIR 225 in JEE Advanced alongside his 12th board exams, marking the highest rank produced by any coaching institute in Sikar. He is currently pursuing Engineering at IIT Bombay.",
            image: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
            category: "JEE Advanced",
            batch: "Super-50 JEE Batch"
        },
        {
            id: 3,
            name: "Saurabh Agarwal",
            exam: "NEET-UG",
            rank: "AIR 87",
            score: "710/720 Marks",
            college: "AIIMS New Delhi Selected",
            badge: "Top-100 All India",
            stream: "neet",
            highlightLine: "Sikar's Only Top-100 Medical Rank",
            story: "Saurabh is one of only two students in the entire Sikar district to secure a Top-100 All India Rank in NEET-UG with 710/720 marks, qualifying directly for AIIMS New Delhi through intensive faculty guidance.",
            image: "/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg",
            category: "NEET-UG",
            batch: "Target Medical Pioneer"
        },
        {
            id: 4,
            name: "Navdeep Mann",
            exam: "JEE Advanced",
            rank: "AIR 469",
            score: "99.9768 %tile (Sikar #1)",
            college: "IIT Delhi Qualified",
            badge: "Sikar JEE-Main Topper",
            stream: "jee",
            highlightLine: "JEE Main Session-1 Sikar Topper",
            story: "Navdeep topped Sikar coaching in JEE Main Session-1 with a remarkable 99.9768 percentile and cracked JEE Advanced in his very first attempt with Class 12th through PCP's integrated academic system.",
            image: "/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg",
            category: "JEE Advanced",
            batch: "Class 12th Integrated"
        },
        {
            id: 5,
            name: "Nikhil",
            exam: "JEE Main",
            rank: "99.9478 %tile",
            score: "99.9478 %tile Club",
            college: "Top NIT / IIT Selected",
            badge: "With XII • 99.94%tile",
            stream: "jee",
            highlightLine: "Conquered JEE Main in 1st Attempt",
            story: "Nikhil achieved 99.9478 percentile in JEE Main with Class 12th board exams. PCP's round-the-clock faculty doubt counters and disciplined hostel schedule ensured his uninterrupted focus.",
            image: "/uploads/pcp/theme_toppers/nikhil_jeemain.jpg",
            category: "JEE Main",
            batch: "PCP Residential Wing"
        },
        {
            id: 6,
            name: "Braj Kishor Meena",
            exam: "JEE Advanced",
            rank: "AIR 677",
            score: "99.9451 %tile Club",
            college: "IIT Roorkee Qualified",
            badge: "First Attempt IITian",
            stream: "jee",
            highlightLine: "Direct IIT Selection with 12th",
            story: "Braj Kishor cracked JEE Advanced alongside 12th standard with a high national rank, transitioning seamlessly from pre-foundation to elite JEE batches at PCP Sikar.",
            image: "/uploads/pcp/theme_toppers/braj_kishor_air677.jpg",
            category: "JEE Advanced",
            batch: "Board + IIT Pioneer"
        },
        {
            id: 7,
            name: "Aman Nehra",
            exam: "NEET-UG",
            rank: "AIR 240",
            score: "695/720 Marks",
            college: "SMS Medical College, Jaipur",
            badge: "Top State Ranker",
            stream: "neet",
            highlightLine: "Premier Medical Seat in First Attempt",
            story: "Aman excelled in NEET-UG with an extraordinary 695 marks, securing a top MBBS seat at Rajasthan's premier SMS Medical College through disciplined NCERT revision and daily faculty mentoring.",
            image: "/uploads/pcp/theme_toppers/devesh_joshi.jpg",
            category: "NEET-UG",
            batch: "NEET Dropper Pinnacle"
        },
        {
            id: 8,
            name: "Vikas Dhakharwal",
            exam: "JEE Advanced",
            rank: "AIR 779",
            score: "99.9519 %tile Club",
            college: "IIT Kanpur Qualified",
            badge: "Premier Tech College",
            stream: "jee",
            highlightLine: "IIT Kanpur Computer Science Seat",
            story: "Vikas secured top percentile in JEE Main (99.9519) and conquered JEE Advanced in the same year, qualifying for prestigious engineering branches at IIT Kanpur.",
            image: "/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
            category: "JEE Advanced",
            batch: "Target JEE Advanced"
        },
        {
            id: 9,
            name: "Rahul Kumawat",
            exam: "JEE Main",
            rank: "99.9423 %tile",
            score: "99.9423 %tile Marks",
            college: "Premier Tech Institute",
            badge: "Target Batch Star",
            stream: "jee",
            highlightLine: "Mastered JEE in Single Attempt",
            story: "Rahul was part of PCP's dedicated Target batch, systematically mastering advanced physics and mathematics through comprehensive test desk series to score 99.9423 percentile.",
            image: "/uploads/pcp/theme_toppers/rahul_kumawat_jeemain.jpg",
            category: "JEE Main",
            batch: "Target Achiever Batch"
        },
        {
            id: 10,
            name: "Priya Sharma",
            exam: "NEET-UG",
            rank: "AIR 312",
            score: "690/720 Marks",
            college: "AIIMS Jodhpur Qualified",
            badge: "AIIMS Medical Star",
            stream: "neet",
            highlightLine: "Direct AIIMS Selection from Sikar",
            story: "Priya converted her medical dream into reality with 690 marks in NEET, achieving a prestigious AIIMS Jodhpur admission powered by PCP's 12-hour continuous doctor faculty doubt desks.",
            image: "/uploads/pcp/theme_toppers/saurabh_agarwal.jpg",
            category: "NEET-UG",
            batch: "Target Medical Star"
        }
    ];

    // Filter toppers based on selected tab ('all' | 'jee' | 'neet')
    const currentToppers = toppers.filter(t => {
        if (activeTab === 'jee') return t.stream === 'jee';
        if (activeTab === 'neet') return t.stream === 'neet';
        return true;
    });

    const N = currentToppers.length;

    // Continuous upward revolving motion along the circular arc in an infinite loop
    useEffect(() => {
        if (N <= 1) return;
        const interval = setInterval(() => {
            setActiveIndex((curr) => (curr + 1) % N);
        }, 2200);
        return () => clearInterval(interval);
    }, [N]);

    // Safe mathematical modulo helper for wrapping negative slot indices
    const mod = (n, m) => {
        if (!m || m <= 0) return 0;
        return ((n % m) + m) % m;
    };

    const safeIndex = N > 0 ? mod(activeIndex, N) : 0;
    const activeTopper = (currentToppers && currentToppers[safeIndex]) || currentToppers[0] || toppers[0];

    // Mathematical Concentric Orbital Geometry
    // Center: cx = 225, cy = 270
    // Main Circle: R_main = 195 (diameter = 390px, left edge = 30px, right edge = 420px)
    // Orbit Arc: R_orbit = 244 (compact gap = 49px, center thumbnail at x = 469px)
    // Left Decorative Arc: R_left = 212 (uniform concentric 17px gap hugging circle contour)
    const cx = 225;
    const cy = 270;
    const R_main = 195;
    const R_orbit = 244;
    const R_left = 212;

    // 7 positions along the arc for smooth continuous upward glide:
    const slotAngles = {
        exit: -70,
        top: -52,
        upper: -26,
        center: 0,
        lower: 26,
        bottom: 52,
        entry: 70
    };

    const getCoord = (deg) => {
        const rad = (deg * Math.PI) / 180;
        return {
            x: Math.round(cx + R_orbit * Math.cos(rad)),
            y: Math.round(cy + R_orbit * Math.sin(rad))
        };
    };

    const slotCoords = {
        exit: getCoord(slotAngles.exit),
        top: getCoord(slotAngles.top),
        upper: getCoord(slotAngles.upper),
        center: getCoord(slotAngles.center),
        lower: getCoord(slotAngles.lower),
        bottom: getCoord(slotAngles.bottom),
        entry: getCoord(slotAngles.entry)
    };

    // Arc path from -65° to +65°
    const arcStartRad = (-65 * Math.PI) / 180;
    const arcEndRad = (65 * Math.PI) / 180;
    const arcStart = {
        x: Math.round(cx + R_orbit * Math.cos(arcStartRad)),
        y: Math.round(cy + R_orbit * Math.sin(arcStartRad))
    };
    const arcEnd = {
        x: Math.round(cx + R_orbit * Math.cos(arcEndRad)),
        y: Math.round(cy + R_orbit * Math.sin(arcEndRad))
    };

    // Center point coordinates (directly in front of the main circle at y = cy, angle = 0°)
    const centerPointX = slotCoords.center.x; // 469
    const centerPointY = slotCoords.center.y; // 270
    const mainRimX = cx + R_main;             // 420
    const mainRimY = cy;                      // 270

    // Left curved decorative bracket line parameters (strictly concentric with main circle)
    const leftTop = {
        x: Math.round(cx + R_left * Math.cos((215 * Math.PI) / 180)),
        y: Math.round(cy + R_left * Math.sin((215 * Math.PI) / 180))
    };
    const leftBottom = {
        x: Math.round(cx + R_left * Math.cos((145 * Math.PI) / 180)),
        y: Math.round(cy + R_left * Math.sin((145 * Math.PI) / 180))
    };
    const leftInnerTop = {
        x: Math.round(cx + (R_left - 6) * Math.cos((212 * Math.PI) / 180)),
        y: Math.round(cy + (R_left - 6) * Math.sin((212 * Math.PI) / 180))
    };
    const leftInnerBottom = {
        x: Math.round(cx + (R_left - 6) * Math.cos((148 * Math.PI) / 180)),
        y: Math.round(cy + (R_left - 6) * Math.sin((148 * Math.PI) / 180))
    };

    // Visible slots dynamically computed with safe modulo wrapping
    const visibleSlots = [
        { key: 'top', topper: currentToppers[mod(safeIndex + 2, N)], coord: slotCoords.top, opacity: 1, topperIdx: mod(safeIndex + 2, N) },
        { key: 'upper', topper: currentToppers[mod(safeIndex + 1, N)], coord: slotCoords.upper, opacity: 1, topperIdx: mod(safeIndex + 1, N) },
        { key: 'center', topper: currentToppers[safeIndex], coord: slotCoords.center, opacity: 1, isCenter: true, topperIdx: safeIndex },
        { key: 'lower', topper: currentToppers[mod(safeIndex - 1, N)], coord: slotCoords.lower, opacity: 1, topperIdx: mod(safeIndex - 1, N) },
        { key: 'bottom', topper: currentToppers[mod(safeIndex - 2, N)], coord: slotCoords.bottom, opacity: 1, topperIdx: mod(safeIndex - 2, N) },
    ].filter(slot => Boolean(slot.topper));

    return (
        <section 
            id="results-orbit" 
            className="relative scroll-mt-24 pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-8 lg:pb-10 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white overflow-hidden font-sans select-none shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
        >
            {/* Ambient Nebula Light behind Orbit */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-purple-600/20 via-[#280063]/20 to-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Section Header with JEE & NEET Achievers Tab Switch */}
                <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                        Proven National Ranks in{' '}
                        <span className="text-[#FFCC00]">
                            JEE &amp; NEET
                        </span>
                    </h2>

                    {/* Interactive Tab Switch: JEE Achievers | NEET Achievers */}
                    <div className="mt-5 inline-flex items-center p-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-sm gap-1.5">
                        <button
                            type="button"
                            onClick={() => { setActiveTab('jee'); setActiveIndex(0); }}
                            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                                activeTab === 'jee'
                                    ? 'bg-[#280063] text-white shadow-md shadow-purple-950/40 scale-102'
                                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                            }`}
                        >
                            <Atom className="w-4 h-4 text-amber-300" />
                            <span>JEE Achievers</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => { setActiveTab('neet'); setActiveIndex(0); }}
                            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all duration-300 cursor-pointer flex items-center gap-1.5 ${
                                activeTab === 'neet'
                                    ? 'bg-[#280063] text-white shadow-md shadow-purple-950/40 scale-102'
                                    : 'text-purple-200 hover:text-white hover:bg-white/10'
                            }`}
                        >
                            <Stethoscope className="w-4 h-4 text-emerald-300" />
                            <span>NEET Achievers</span>
                        </button>
                    </div>
                </div>

                {/* Main 2-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    
                    {/* LEFT COLUMN: Identical Scaled Orbit for Desktop & Mobile (lg:col-span-6) */}
                    <div className="reveal-scroll lg:col-span-6 flex flex-col justify-center items-center">
                        
                        {/* Unified Responsive Stage: Scaled with exact mathematical precision for both Mobile & Desktop */}
                        <div className="relative w-[360px] sm:w-[540px] h-[390px] sm:h-[540px] flex items-center justify-center overflow-visible">
                            
                            {/* Inner Stage Container: 540x540 scaled to 0.70 on mobile (enlarges photos for touch and readability) */}
                            <div className="absolute w-[540px] h-[540px] origin-center scale-[0.70] sm:scale-100 transition-transform duration-300">
                                
                                {/* SVG Layer: Orbital Arc + ARROW Line Connecting Center Image + Left Curved Bracket Line */}
                                <svg 
                                    className="absolute inset-0 w-full h-full pointer-events-none z-10" 
                                    viewBox="0 0 540 540"
                                >
                                    <defs>
                                        <linearGradient id="activeBeamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                                        </linearGradient>
                                        <linearGradient id="arcGlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                                            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.4" />
                                        </linearGradient>
                                        <linearGradient id="leftStemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                                            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
                                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.4" />
                                        </linearGradient>
                                    </defs>

                                    {/* 1. Concentric Dashed Arc Track connecting all small images along the circular path in crisp WHITE */}
                                    <path 
                                        d={`M ${arcStart.x} ${arcStart.y} A ${R_orbit} ${R_orbit} 0 0 1 ${arcEnd.x} ${arcEnd.y}`}
                                        fill="none" 
                                        stroke="#ffffff" 
                                        strokeOpacity="0.85" 
                                        strokeWidth="2.5" 
                                        strokeDasharray="6 6"
                                    />

                                    {/* 2. Direct ARROW Line Connecting Main Circle to the Center Small Image in crisp WHITE */}
                                    <g className="transition-all duration-300">
                                        {/* Glowing under-line */}
                                        <line 
                                            x1={mainRimX} 
                                            y1={mainRimY} 
                                            x2={centerPointX - 31} 
                                            y2={centerPointY} 
                                            stroke="#ffffff" 
                                            strokeWidth="5" 
                                            strokeOpacity="0.3" 
                                            strokeLinecap="round"
                                        />
                                        {/* Solid main beam line */}
                                        <line 
                                            x1={mainRimX} 
                                            y1={mainRimY} 
                                            x2={centerPointX - 31} 
                                            y2={centerPointY} 
                                            stroke="#ffffff" 
                                            strokeWidth="3" 
                                            strokeLinecap="round"
                                        />
                                        {/* Sharp ARROW HEAD pointing directly into the center small thumbnail circle */}
                                        <polygon 
                                            points={`${centerPointX - 42},${centerPointY - 6} ${centerPointX - 31},${centerPointY} ${centerPointX - 42},${centerPointY + 6}`} 
                                            fill="#ffffff" 
                                            stroke="#280063" 
                                            strokeWidth="1.2"
                                        />
                                        {/* Main Circle Rim Anchor Dot */}
                                        <circle 
                                            cx={mainRimX} 
                                            cy={mainRimY} 
                                            r="4.5" 
                                            fill="#ffffff" 
                                            stroke="#280063" 
                                            strokeWidth="2"
                                        />
                                    </g>

                                    {/* 3. Left-Side Curved Decorative Line with Top & Bottom Loops in crisp WHITE */}
                                    <g className="transition-all duration-300">
                                        {/* Top Loop / Circle Ring with inner dot */}
                                        <circle cx={leftTop.x} cy={leftTop.y} r="5.5" fill="white" stroke="white" strokeWidth="2.2" />
                                        <circle cx={leftTop.x} cy={leftTop.y} r="2" fill="#280063" />

                                        {/* Outer Concentric Curved Arc Line in crisp white */}
                                        <path 
                                            d={`M ${leftTop.x} ${leftTop.y} A ${R_left} ${R_left} 0 0 0 ${leftBottom.x} ${leftBottom.y}`}
                                            fill="none" 
                                            stroke="white" 
                                            strokeWidth="2.5" 
                                            strokeOpacity="0.85"
                                        />
                                        {/* Inner parallel accent arc line */}
                                        <path 
                                            d={`M ${leftInnerTop.x} ${leftInnerTop.y} A ${R_left - 6} ${R_left - 6} 0 0 0 ${leftInnerBottom.x} ${leftInnerBottom.y}`}
                                            fill="none" 
                                            stroke="white" 
                                            strokeWidth="1.5" 
                                            strokeOpacity="0.5"
                                        />

                                        {/* Bottom Loop / Circle Ring with inner dot */}
                                        <circle cx={leftBottom.x} cy={leftBottom.y} r="5.5" fill="white" stroke="white" strokeWidth="2.2" />
                                        <circle cx={leftBottom.x} cy={leftBottom.y} r="2" fill="#280063" />
                                    </g>
                                </svg>

                                {/* Main Center Showcase Circle (White Card Treatment matching user's request) */}
                                <div 
                                    className="absolute rounded-full p-2.5 bg-white/20 backdrop-blur-md shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)] flex items-center justify-center shrink-0 z-20 group border-2 border-white/60"
                                    style={{
                                        left: `${cx - R_main}px`,
                                        top: `${cy - R_main}px`,
                                        width: `${R_main * 2}px`,
                                        height: `${R_main * 2}px`
                                    }}
                                >
                                    {/* Inner Photo Container - White Card Border & Clean Contrast */}
                                    <div className="relative w-full h-full rounded-full overflow-hidden bg-white border-4 border-white shadow-2xl">
                                        
                                        {/* Student Image: Large, Natural, Crisp, Unobscured */}
                                        <img 
                                            src={activeTopper.image} 
                                            alt={activeTopper.name}
                                            key={activeTopper.id}
                                            width="340"
                                            height="340"
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover object-center transition-all duration-500 ease-out transform scale-100 group-hover:scale-103"
                                        />

                                        {/* Coaching Tag along left inner rim */}
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-center text-white/90 drop-shadow-md text-xs font-black tracking-widest uppercase select-none pointer-events-none z-20">
                                            <span>With XII</span>
                                        </div>

                                        {/* White Bottom Card Presentation Inside Student Circle */}
                                        <div className="absolute inset-x-0 bottom-0 pt-8 pb-3.5 px-4 bg-gradient-to-t from-white via-white/95 via-white/85 to-transparent flex flex-col items-center text-center text-slate-900 z-20 transition-all duration-300">
                                            
                                            {/* Rank Capsule Pill with Emerald Pulsing Status Dot */}
                                            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-purple-100 border border-purple-200 text-[#280063] text-xs font-black uppercase tracking-wider mb-1 shadow-xs">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                <span>{activeTopper.rank} • {activeTopper.exam}</span>
                                            </div>

                                            {/* Student Name in dark readable font */}
                                            <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight mb-2">
                                                {activeTopper.name}
                                            </h3>

                                            {/* View Rank Story Pill Button */}
                                            <a 
                                                href="/category/jee-coachings"
                                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#280063] hover:bg-[#280063] text-white font-black text-xs shadow-md hover:shadow-purple-500/30 transition-all hover:scale-105 active:scale-95"
                                            >
                                                <span>View Rank Story</span>
                                                <ArrowRight className="w-3 h-3 text-purple-200" />
                                            </a>

                                        </div>

                                    </div>
                                </div>

                                {/* Orbital Arc Thumbnails: Enlarged for clear visibility & tap-friendliness on mobile & desktop */}
                                {/* Moving upward in smooth motion loop */}
                                <div className="absolute inset-0 pointer-events-none z-30">
                                    {visibleSlots.map(({ key, topper, coord, isCenter, topperIdx }) => {
                                        if (!topper) return null;
                                        const thumbSize = isCenter ? 62 : 56;
                                        return (
                                            <button
                                                key={`${key}-${topper.id || topperIdx}`}
                                                type="button"
                                                onClick={() => setActiveIndex(topperIdx)}
                                                style={{
                                                    left: `${coord.x}px`,
                                                    top: `${coord.y}px`,
                                                    transform: 'translate(-50%, -50%)',
                                                    width: `${thumbSize}px`,
                                                    height: `${thumbSize}px`,
                                                    transition: 'left 0.65s cubic-bezier(0.34, 1.25, 0.64, 1), top 0.65s cubic-bezier(0.34, 1.25, 0.64, 1), opacity 0.4s ease-out'
                                                }}
                                                className={`pointer-events-auto absolute rounded-full flex items-center justify-center cursor-pointer ${
                                                    isCenter ? 'z-40' : 'z-20 hover:opacity-100'
                                                }`}
                                                title={`${topper?.name || 'Student'} - ${topper?.rank || ''}`}
                                                aria-label={`Select ${topper?.name || 'Student'}`}
                                            >
                                                {/* Outer Pulsing Glow Ring on Center Active Node in WHITE */}
                                                {isCenter && (
                                                    <span className="absolute -inset-2 rounded-full border-2 border-white animate-ping opacity-90 pointer-events-none" />
                                                )}

                                                {/* Thumbnail Avatar Image with Crisp White Border & White Ring */}
                                                <div 
                                                    style={{ width: `${thumbSize}px`, height: `${thumbSize}px` }}
                                                    className={`relative rounded-full overflow-hidden border-2 transition-all ${
                                                        isCenter 
                                                            ? 'border-white ring-4 ring-white shadow-[0_0_22px_rgba(255,255,255,0.7)]' 
                                                            : 'border-white ring-2 ring-white/70 shadow-[0_0_12px_rgba(255,255,255,0.4)] hover:ring-white hover:scale-105'
                                                    }`}
                                                >
                                                    <img 
                                                        src={topper?.image} 
                                                        alt={topper?.name || 'Student'} 
                                                        width="56"
                                                        height="56"
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="w-full h-full object-cover" 
                                                    />
                                                </div>

                                                {/* Rank Badge on Center Active Node in Crisp White */}
                                                {isCenter && (
                                                    <span className="absolute -bottom-2 -right-1 px-2.5 py-0.5 rounded-full bg-white text-[#280063] text-xs font-black uppercase shadow-md border border-purple-200 whitespace-nowrap">
                                                        {topper?.rank}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT COLUMN: Dedicated Topper Narrative & PCP Result Legacy (lg:col-span-6) */}
                    {/* NO bullet list! Pure rich content about the active center student and the academy */}
                    <div className="reveal-scroll lg:col-span-6 flex flex-col justify-center">
                        
                        {/* Eyebrow Badge */}
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold border border-white/15 shadow-2xs w-fit mb-3">
                            <Trophy className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                            <span>National Benchmark Spotlight • {activeTopper.badge}</span>
                        </div>

                        {/* Dynamic Headline Highlighting the Active Center Student */}
                        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-tight leading-tight">
                            {activeTopper.name}:{' '}
                            <span className="text-amber-300 underline decoration-amber-400/40 decoration-4 underline-offset-4">
                                {activeTopper.rank} in {activeTopper.exam}
                            </span>
                        </h2>

                        {/* Active Student Key Performance Metric Cards (White Cards) */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
                            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Examination</span>
                                <span className="text-xs sm:text-[13px] font-black text-slate-900 mt-0.5 block truncate">{activeTopper.exam}</span>
                            </div>
                            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
                                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block">All India Rank</span>
                                <span className="text-xs sm:text-[13px] font-black text-[#280063] mt-0.5 block truncate">{activeTopper.rank}</span>
                            </div>
                            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
                                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">Score / %tile</span>
                                <span className="text-xs sm:text-[13px] font-black text-emerald-700 mt-0.5 block truncate">{activeTopper.score}</span>
                            </div>
                            <div className="aquafix-card-hover p-3 rounded-xl bg-white border border-purple-200/90 shadow-xs">
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Premier Campus</span>
                                <span className="text-xs sm:text-[13px] font-black text-slate-900 mt-0.5 block truncate">{activeTopper.college}</span>
                            </div>
                        </div>

                        {/* Active Student Authentic Preparation Journey Card (White Card) */}
                        <div className="aquafix-card-hover mt-4 p-4 rounded-2xl bg-white border border-purple-200/80 shadow-sm relative overflow-hidden">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#280063] shrink-0 shadow-xs">
                                    <img src={activeTopper.image} alt={activeTopper.name} width="40" height="40" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <h4 className="text-sm font-black text-slate-900">{activeTopper.name}'s Success Journey</h4>
                                        <span className="px-2 py-0.5 rounded-full bg-purple-50 border border-purple-200 text-[#280063] text-xs font-bold">{activeTopper.batch}</span>
                                    </div>
                                    <p className="text-xs sm:text-[13px] text-slate-700 mt-1.5 leading-relaxed font-normal">
                                        "{activeTopper.story}"
                                    </p>
                                </div>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-purple-100 flex items-center gap-2 text-xs text-[#280063] font-bold">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>Classroom Verified Student • Supervised Mentorship</span>
                            </div>
                        </div>



                        {/* Bottom Action Row: Primary Button + Sikar Benchmark Stamp */}
                        <div className="flex flex-wrap items-center gap-4 mt-5 pt-3 border-t border-white/15">
                            
                            {/* Primary Button */}
                            <a
                                href="/results"
                                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#FFCC00] hover:bg-[#FFCC00] text-[#280063] font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-102 active:scale-98"
                            >
                                <span>Explore All Merit Lists</span>
                                <ArrowRight className="w-4 h-4 text-[#280063]" />
                            </a>

                            {/* Secondary Stat Pill */}
                            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-purple-200/90 shadow-xs">
                                <Award className="w-4 h-4 text-[#280063] shrink-0" />
                                <span className="text-xs font-bold text-slate-800">
                                    AIR 1 Verified in NEET • 720/720
                                </span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
