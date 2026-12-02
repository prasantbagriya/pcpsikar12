// @ts-nocheck
import React from 'react';
import { 
    Trophy,
    Zap,
    Target,
    BarChart3,
    Star
} from 'lucide-react';

export default function PcpBriefSection() {
    return (
        <section 
            id="pcp-brief-section" 
            className="relative py-10 sm:py-12 lg:py-14 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white overflow-hidden font-sans select-none shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
        >
            {/* Soft Ambient Radial Light for depth */}
            <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-10 w-[500px] h-[300px] bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
            <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* 2-Column Responsive Layout: Editorial Text (col-span-7) + Staggered Slatted Photo Collage (col-span-5) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    
                    {/* LEFT COLUMN (lg:col-span-7): Editorial Layout */}
                    <div className="lg:col-span-7 space-y-6">
                        
                        {/* Main Title */}
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-[42px] font-black text-white tracking-tight leading-[1.18]">
                            PCP Sikar:{' '}
                            <span className="text-[#FFCC00]">
                                The Best JEE &amp; NEET Coaching
                            </span>{' '}
                            in Sikar
                        </h2>

                        {/* Three Structured Editorial Paragraphs - Crisp Pure White Text */}
                        <div className="relative pl-4 sm:pl-5 border-l-3 border-amber-400 space-y-4 text-white text-sm sm:text-[15.5px] leading-relaxed">
                            
                            {/* Paragraph 1: Legacy, Vision & Transforming Sikar */}
                            <p>
                                Founded under the visionary leadership of Prince Eduhub, <strong className="text-white font-extrabold">PCP Sikar (Prince Career Pioneer)</strong> stands as Rajasthan’s undisputed leader in IIT-JEE and NEET-UG coaching. Over an illustrious <strong className="text-amber-300 font-extrabold">17+ year journey</strong>, PCP has played a foundational role in elevating Sikar into India’s most trusted education hub. Combining a 100+ acre academic campus, disciplined residential hostels, and an inspiring academic culture, PCP empowers students from across the country to transform their career ambitions into reality.
                            </p>

                            {/* Paragraph 2: Pedagogy & 12-Hour Doubt Desks */}
                            <p>
                                What makes PCP Sikar the premier coaching choice is its scientifically structured pedagogy, mentored by a permanent faculty panel of <strong className="text-white font-extrabold">senior IITians, NITians, and top medical doctors</strong>. The curriculum combines line-by-line NCERT mastery with daily practice sheets (DPP) and CBT mock simulations. Setting a national benchmark, PCP runs <strong className="text-amber-300 font-extrabold">North India’s only 12-Hour Non-Stop Faculty Doubt Counters (8:00 AM to 8:00 PM)</strong>, ensuring that every student resolves conceptual bottlenecks on the very same day.
                            </p>

                            {/* Paragraph 3: Results, National AIR-1 & Selection Ratio */}
                            <p>
                                PCP’s disciplined training model consistently yields historic national records. PCP created history by delivering <strong className="text-amber-300 font-extrabold">NEET All India Rank 1 (AIR-1, 720/720 Perfect Score)</strong> and <strong className="text-white font-extrabold">JEE Advanced AIR-225 (Sikar coaching topper)</strong>. Having successfully guided over <strong className="text-white font-extrabold">10,000+ selections in NEET</strong> and <strong className="text-white font-extrabold">5,000+ selections in JEE</strong>, PCP commands the highest selection ratio in India—<strong className="text-amber-300 font-extrabold">1 in every 4 students in JEE Advanced</strong> and <strong className="text-amber-300 font-extrabold">1 in every 5 in NEET-UG</strong>.
                            </p>

                        </div>

                        {/* Trust Badges Bar */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            {[
                                { icon: Trophy, color: 'text-amber-400', text: "AIR-1 NEET (720/720)" },
                                { icon: Zap, color: 'text-amber-400', text: "12-Hr Doubt Counters" },
                                { icon: Target, color: 'text-purple-300', text: "10K+ NEET & 5K+ JEE" },
                                { icon: BarChart3, color: 'text-amber-300', text: "1:4 JEE & 1:5 NEET Ratio" }
                            ].map((badge, idx) => {
                                const IconComponent = badge.icon;
                                return (
                                    <span 
                                        key={idx} 
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs font-bold shadow-xs"
                                    >
                                        <IconComponent className={`w-3.5 h-3.5 ${badge.color} shrink-0`} />
                                        <span>{badge.text}</span>
                                    </span>
                                );
                            })}
                        </div>

                    </div>

                    {/* RIGHT COLUMN (lg:col-span-5): 3-SLAT STAGGERED MASKED CAMPUS COLLAGE (Exact Reference Design) */}
                    <div className="lg:col-span-5 relative z-20 flex justify-center items-center select-none pt-4 lg:pt-0">
                        
                        {/* Soft Ambient Warm Glow behind the slats */}
                        <div className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-purple-600/25 blur-3xl pointer-events-none -translate-x-2 -translate-y-2" />
                        
                        {/* Slatted Image Container with Star Badge */}
                        <div className="relative w-full max-w-[480px] sm:max-w-[500px] aspect-[1/0.92] select-none group">
                            
                            {/* SVG Masked Continuous Image across 3 staggered pillars */}
                            <svg viewBox="0 0 600 550" className="w-full h-full overflow-visible drop-shadow-[0_22px_45px_rgba(0,0,0,0.6)]">
                                <defs>
                                    <clipPath id="pcp-brief-slat-mask">
                                        {/* Left Main Card */}
                                        <rect x="15" y="15" width="280" height="520" rx="26" ry="26" />
                                        {/* Middle Staggered Lower Pill */}
                                        <rect x="312" y="95" width="120" height="440" rx="28" ry="28" />
                                        {/* Right Staggered Upper Pill */}
                                        <rect x="448" y="15" width="120" height="440" rx="28" ry="28" />
                                    </clipPath>
                                </defs>
                                
                                {/* Single Continuous Campus Image revealed through all 3 slats */}
                                <image 
                                    href="/uploads/pcp/pcp_sikar_campus_square.png" 
                                    x="0" 
                                    y="0" 
                                    width="600" 
                                    height="550" 
                                    preserveAspectRatio="xMidYMid slice" 
                                    clipPath="url(#pcp-brief-slat-mask)"
                                    className="transform group-hover:scale-105 transition-transform duration-700 ease-out origin-center"
                                />
                            </svg>

                            {/* Top-Left Floating Badge matching Reference (Star Icon + Two-line Text) */}
                            <div className="absolute top-5 left-5 sm:top-6 sm:left-6 flex items-center gap-2.5 z-20 pointer-events-none">
                                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FFCC00] text-[#280063] flex items-center justify-center shadow-lg shrink-0">
                                    <Star className="w-4 h-4 fill-[#280063] text-[#280063]" />
                                </div>
                                <div className="flex flex-col text-left">
                                    <span className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                                        National Record Holder
                                    </span>
                                    <span className="text-xs font-medium text-[#FFCC00] leading-tight mt-0.5">
                                        AIR-1 in NEET (720/720)
                                    </span>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
