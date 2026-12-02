// @ts-nocheck
import React, { useState } from 'react';
import { 
    Award, 
    CheckCircle2, 
    ArrowRight, 
    Download, 
    ShieldCheck, 
    Check,
    Stethoscope,
    Compass,
    Rocket
} from 'lucide-react';

export default function PcpPsatTestSection() {
    const [selectedStream, setSelectedStream] = useState('neet');

    const streamDetails = {
        neet: {
            title: "NEET-UG Medical Division",
            eligibility: "Classes 11th, 12th & 12th Pass (Dropper)",
            pattern: "720 Marks • NCERT Biology, Physics & Chemistry",
            scholarship: "Up to 100% Tuition & Hostel Fee Waiver"
        },
        jee: {
            title: "IIT-JEE Engineering Division",
            eligibility: "Classes 11th, 12th & 12th Pass (Dropper)",
            pattern: "300 Marks • Computer Based Test (CBT)",
            scholarship: "Direct Admission to Super-50 Batch + 100% Concession"
        },
        foundation: {
            title: "Pre-Foundation & Olympiad",
            eligibility: "Classes 5th, 6th, 7th, 8th, 9th & 10th",
            pattern: "Science, Mathematics & Mental Aptitude",
            scholarship: "Cash Awards, Gold Medals & School Fee Waivers"
        }
    };

    const current = streamDetails[selectedStream];

    return (
        <section 
            id="psat-test-series" 
            className="w-full py-10 sm:py-12 lg:py-14 bg-white text-slate-900 font-sans relative select-none overflow-hidden"
        >
            <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    
                    {/* LEFT AREA (lg:col-span-8): Fluid Content, Stream Selector & Notes */}
                    <div className="lg:col-span-8 space-y-4 text-left">
                        
                        {/* Headline */}
                        <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-[1.2]">
                            P-SAT 2026-27{' '}
                            <span className="text-[#280063]">All-India Test Series</span>{' '}
                            <span className="text-amber-600">&amp; Talent Awards</span>
                        </h2>

                        {/* Subtitle */}
                        <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                            India’s biggest talent discovery exam for NEET &amp; JEE aspirants. Experience real NTA CBT simulation, benchmark your national rank, and compete for over <strong className="text-slate-900 font-bold">₹108 Crore in merit scholarships</strong>.
                        </p>

                        {/* Stream Selection Chips */}
                        <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setSelectedStream('neet')}
                                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                                        selectedStream === 'neet'
                                            ? 'bg-[#280063] text-white shadow-sm'
                                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80'
                                    }`}
                                >
                                    <Stethoscope className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    <span>NEET-UG Medical</span>
                                    {selectedStream === 'neet' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedStream('jee')}
                                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                                        selectedStream === 'jee'
                                            ? 'bg-[#280063] text-white shadow-sm'
                                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80'
                                    }`}
                                >
                                    <Compass className={`w-3.5 h-3.5 shrink-0 ${selectedStream === 'jee' ? 'text-[#FFCC00]' : 'text-[#280063]'}`} />
                                    <span>IIT-JEE Engineering</span>
                                    {selectedStream === 'jee' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedStream('foundation')}
                                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                                        selectedStream === 'foundation'
                                            ? 'bg-[#280063] text-white shadow-sm'
                                            : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80'
                                    }`}
                                >
                                    <Rocket className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                                    <span>Pre-Foundation (5th–10th)</span>
                                    {selectedStream === 'foundation' && <Check className="w-3.5 h-3.5 text-amber-400" />}
                                </button>
                            </div>

                            {/* Stream Dynamic Benefit Snippet */}
                            <div className="text-xs text-slate-600 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200/80 inline-flex items-center gap-2 shadow-2xs">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                <span><strong className="text-slate-900">{current.title}:</strong> {current.scholarship} ({current.eligibility})</span>
                            </div>
                        </div>

                        {/* Trust Footer Note */}
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>Free Registration for Top Scorers • Available Online on PCP Air App &amp; Offline at 100+ Centers.</span>
                        </div>

                    </div>

                    {/* RIGHT AREA (lg:col-span-4): Call to Action Buttons */}
                    <div className="lg:col-span-4 flex flex-col justify-center items-stretch lg:items-end">
                        
                        {/* Buttons Container */}
                        <div className="flex flex-row lg:flex-col items-stretch gap-2.5 sm:gap-3 w-full">
                            
                            {/* Button 1: Register for P-SAT */}
                            <a 
                                href="https://princeeduhub.com" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="flex-1 w-full px-4 sm:px-6 py-3.5 rounded-lg bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer text-center whitespace-nowrap"
                            >
                                <span>Register for P-SAT 2026-27</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                            </a>

                            {/* Button 2: Download Syllabus */}
                            <a 
                                href="#psat-syllabus" 
                                className="flex-1 w-full px-4 sm:px-6 py-3.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer text-center whitespace-nowrap"
                            >
                                <Download className="w-4 h-4 text-slate-500 shrink-0" />
                                <span>Download Syllabus</span>
                            </a>

                        </div>

                        {/* Session Note on Desktop */}
                        <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-400 mt-3">
                            <Award className="w-3.5 h-3.5 text-[#280063]" />
                            <span>National Scholarship Registration Open</span>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
