// @ts-nocheck
import React from 'react';
import { 
    Building2, 
    Trophy, 
    GraduationCap, 
    ArrowUpRight, 
    Phone, 
    MapPin
} from 'lucide-react';

export default function PcpCampusesSection() {
    return (
        <section 
            id="campuses" 
            className="w-full bg-white py-14 sm:py-16 lg:py-20 select-none relative overflow-hidden"
            aria-label="Three World-Class Campuses in Sikar"
        >
            {/* Same Container Width as Other Sections (1520px) */}
            <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* ============================================================== */}
                {/* 1. TOP HEADER: Clean 2-Column Layout Aligned with Page         */}
                {/* ============================================================== */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10 lg:mb-12">
                    <div>
                        <h2 className="text-3xl sm:text-[38px] lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.14]">
                            Three Dedicated Campuses —
                            <br className="hidden sm:inline" />
                            <span className="text-[#280063]">World-Class Infrastructure</span>
                        </h2>
                    </div>
                    <div className="md:max-w-xl">
                        <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                            Spanning over <span className="font-bold text-[#280063]">100+ acres</span> across Sikar, our 3 specialized campuses provide distraction-free academic ecosystems with <span className="font-bold text-slate-900">12-hour continuous faculty doubt desks</span>, Olympic sports grounds, and AC residential hostels.
                        </p>
                    </div>
                </div>

                {/* ============================================================== */}
                {/* 2. 3-CARD BENTO GRID: PCP Brand Theme (Purple & Gold)          */}
                {/* ============================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                    
                    {/* ---------------------------------------------------------- */}
                    {/* CARD 1: Deep PCP Brand Purple (50% / lg:col-span-6)        */}
                    {/* CAMPUS 1: Palwas Road Central Headquarters (100+ Acres)    */}
                    {/* ---------------------------------------------------------- */}
                    <div className="lg:col-span-6 bg-gradient-to-br from-[#27064a] via-[#280063] to-[#280063] text-white rounded-[32px] p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between min-h-[350px] shadow-xl hover:shadow-2xl transition-all duration-300 group border border-purple-800/40">
                        
                        <div className="relative z-10">
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-bold tracking-wide border border-white/20 shadow-xs">
                                <Building2 className="w-3.5 h-3.5 text-amber-300" />
                                <span>Campus 1 • Central Headquarters</span>
                            </div>

                            {/* Campus Name & Headline */}
                            <h3 className="text-2xl sm:text-[26px] font-black text-white leading-tight tracking-tight mt-4 max-w-md">
                                Palwas Road Central Mega Campus: Academic Council &amp; AC Hostels
                            </h3>
                            
                            <p className="text-xs sm:text-[13px] text-purple-100/90 leading-relaxed mt-2.5 max-w-md font-normal">
                                100+ Acre Mega Campus housing central academic council, 12-hr doubt desks, senior IITian faculty &amp; separate AC residential hostels.
                            </p>
                        </div>

                        {/* Bottom Actions */}
                        <div className="relative z-10 pt-6 flex flex-wrap items-center gap-3">
                            <a 
                                href="https://tour.princeeduhub.com/princt34/old-campus/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFCC00] hover:bg-[#FFCC00] text-[#280063] text-xs font-black transition-colors shadow-md group"
                            >
                                <span>Explore 360° tour</span>
                                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </a>
                            <a 
                                href="tel:+919610892222"
                                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors border border-white/20"
                            >
                                <Phone className="w-3.5 h-3.5 text-amber-300" />
                                <span>+91 96108 92222</span>
                            </a>
                        </div>

                        {/* Right Campus Visual: Real Palwas Campus Facade */}
                        <div className="absolute right-0 bottom-0 h-[88%] w-[44%] max-w-[280px] pointer-events-none select-none overflow-hidden rounded-br-[32px] hidden sm:block">
                            <img 
                                src="/uploads/pcp/pcp_sikar_campus_square.png" 
                                alt="Palwas Road Central Mega Campus"
                                className="w-full h-full object-cover object-center scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-[#27064a] via-[#27064a]/35 to-transparent pointer-events-none" />
                        </div>
                    </div>

                    {/* ---------------------------------------------------------- */}
                    {/* CARD 2: Soft PCP Gold Tint (25% / lg:col-span-3)           */}
                    {/* CAMPUS 2: Prince Brainy Sports Campus                      */}
                    {/* ---------------------------------------------------------- */}
                    <div className="lg:col-span-3 bg-gradient-to-b from-[#fffcf2] to-[#fef5dd] text-slate-900 rounded-[32px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[350px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-amber-200/90">
                        <div>
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-amber-950 text-xs font-bold shadow-xs border border-amber-300">
                                <Trophy className="w-3.5 h-3.5 text-amber-700" strokeWidth={2.2} />
                                <span>Campus 2 • Sports Hub</span>
                            </div>

                            {/* Campus Name */}
                            <h3 className="text-[19px] sm:text-[20px] font-extrabold text-slate-900 leading-snug mt-3.5">
                                Prince Brainy Sports Campus
                            </h3>

                            {/* Specific Campus Facilities */}
                            <p className="text-xs text-slate-700 font-medium leading-relaxed mt-2 line-clamp-3">
                                100+ Acre Green Perimeter • Olympic athletic track, cricket turf, swimming pool &amp; Pre-Foundation wing.
                            </p>
                        </div>

                        {/* Bottom Real Brainy Campus Photo & Direct Call Button */}
                        <div className="mt-5 pt-1 flex flex-col justify-end">
                            <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden shadow-xs border border-amber-900/10 group">
                                <img 
                                    src="/uploads/pcp_brainy_building.webp" 
                                    alt="Prince Brainy Sports Campus Building" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                                
                                <a 
                                    href="tel:+919610602222"
                                    className="absolute bottom-2.5 left-2.5 right-2.5 inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-xs transition-colors"
                                >
                                    <span className="flex items-center gap-1.5 truncate">
                                        <Phone className="w-3 h-3 text-amber-700 shrink-0" />
                                        <span>+91 96106 02222</span>
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* ---------------------------------------------------------- */}
                    {/* CARD 3: Soft PCP Lavender Tint (25% / lg:col-span-3)       */}
                    {/* CAMPUS 3: Piprali Road Academic Hub                        */}
                    {/* ---------------------------------------------------------- */}
                    <div className="lg:col-span-3 bg-gradient-to-b from-[#E0DCFF] to-[#f3e8ff] text-slate-900 rounded-[32px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[350px] shadow-sm hover:shadow-xl transition-all duration-300 group border border-purple-200/90">
                        <div>
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#280063] text-xs font-bold shadow-xs border border-purple-300">
                                <GraduationCap className="w-3.5 h-3.5 text-[#280063]" strokeWidth={2.2} />
                                <span>Campus 3 • Academic Hub</span>
                            </div>

                            {/* Campus Name */}
                            <h3 className="text-[19px] sm:text-[20px] font-extrabold text-slate-900 leading-snug mt-3.5">
                                Piprali Road Coaching Hub
                            </h3>

                            {/* Specific Campus Facilities */}
                            <p className="text-xs text-slate-700 font-medium leading-relaxed mt-2 line-clamp-3">
                                Heart of Sikar coaching landmark • 50+ NTA CBT computer testing labs, daily practice &amp; day-scholar batches.
                            </p>
                        </div>

                        {/* Bottom Real CBT Lab / Smart Classroom Photo & Direct Call Button */}
                        <div className="mt-5 pt-1 flex flex-col justify-end">
                            <div className="relative h-32 sm:h-36 w-full rounded-2xl overflow-hidden shadow-xs border border-purple-900/10 group">
                                <img 
                                    src="/uploads/pcp/pcp_classroom_smart_board.png" 
                                    alt="Piprali Road Academic Hub CBT Labs" 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                                
                                <a 
                                    href="tel:+919610532222"
                                    className="absolute bottom-2.5 left-2.5 right-2.5 inline-flex items-center justify-between px-3.5 py-2 rounded-xl bg-white/95 hover:bg-white text-slate-900 text-xs font-bold shadow-xs transition-colors"
                                >
                                    <span className="flex items-center gap-1.5 truncate">
                                        <Phone className="w-3 h-3 text-[#280063] shrink-0" />
                                        <span>+91 96105 32222</span>
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 text-[#280063] shrink-0" />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
