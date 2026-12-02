// @ts-nocheck
import React from 'react';
import { Link } from '@inertiajs/react';
import { Sparkles, TrendingUp, ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function PcpBlogUpdatesSection({ posts = [] }) {
    // Pick the most relevant posts (preferring JEE/NEET related if available)
    const jeeNeetPost = posts?.find(p => 
        p.title?.toLowerCase().includes('jee') || 
        p.title?.toLowerCase().includes('neet') ||
        p.title?.toLowerCase().includes('iit')
    );
    const post1 = jeeNeetPost || posts?.[0] || null;
    const remainingPosts = (posts || []).filter(p => p.id !== post1?.id);
    const post2 = remainingPosts?.[0] || posts?.[1] || null;
    const post3 = remainingPosts?.[1] || posts?.[2] || null;

    const link1 = post1?.url_path || (post1?.slug ? `/blog/${post1.slug}` : '/blog');
    const link2 = post2?.url_path || (post2?.slug ? `/blog/${post2.slug}` : '/blog');
    const link3 = post3?.url_path || (post3?.slug ? `/blog/${post3.slug}` : '/blog');

    return (
        <section 
            id="blog-section" 
            className="w-full bg-white py-12 sm:py-16 lg:py-20 select-none relative overflow-hidden"
            aria-label="Academic Insights and Student Guidance"
        >
            <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* ============================================================== */}
                {/* 1. TOP HEADER: 2-Column Exact Layout from Reference Screenshot */}
                {/* ============================================================== */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 sm:mb-10 lg:mb-12">
                    <div>
                        <h2 className="text-3xl sm:text-[36px] lg:text-[40px] font-extrabold text-slate-900 tracking-tight leading-[1.16]">
                            Our Insights — Clarity, Strategy,
                            <br className="hidden sm:inline" />
                            Measurable Rank Impact
                        </h2>
                    </div>
                    <div className="md:max-w-[430px] pt-1">
                        <p className="text-[13px] sm:text-[14px] text-slate-600 font-normal leading-relaxed">
                            We are a focused team of IITian &amp; Doctor mentors, academic strategists, and educators with over 17 years of experience driving India’s top competitive ranks.
                        </p>
                    </div>
                </div>

                {/* ============================================================== */}
                {/* 2. 3-CARD BENTO GRID: Exact Aspect Ratios & Pastel Colors      */}
                {/* ============================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                    
                    {/* ---------------------------------------------------------- */}
                    {/* CARD 1: Soft Sky Blue (50% / lg:col-span-6)               */}
                    {/* ---------------------------------------------------------- */}
                    <div className="lg:col-span-6 bg-[#d4e6fe] rounded-[32px] p-7 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[300px] sm:min-h-[320px] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                        
                        <div className="relative z-10">
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-xs">
                                <Sparkles className="w-3.5 h-3.5 text-slate-900 fill-slate-900" />
                                <span>{post1?.category && post1.category !== 'Uncategorized' ? post1.category : 'Academic impact'}</span>
                            </div>

                            {/* Headline */}
                            <h3 className="text-xl sm:text-[22px] font-bold text-slate-900 leading-[1.25] tracking-tight mt-5 max-w-[280px] line-clamp-3">
                                {post1?.title ? post1.title : "35% Increase in Selection Accuracy Through Systematic Testing and Smart Strategy"}
                            </h3>
                        </div>

                        {/* Bottom CTA Button */}
                        <div className="relative z-10 pt-6">
                            <Link 
                                href={link1}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-950 text-white text-[12.5px] font-semibold hover:bg-slate-800 transition-colors shadow-xs group"
                            >
                                <span>Explore article</span>
                                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </Link>
                        </div>

                        {/* Person with Laptop Cutout */}
                        <img 
                            src="/uploads/pcp/bento_man_laptop_perfect.png" 
                            alt="Academic Impact"
                            className="absolute right-0 bottom-0 h-[88%] max-h-[275px] object-contain object-bottom pointer-events-none select-none"
                        />
                    </div>

                    {/* ---------------------------------------------------------- */}
                    {/* CARD 2: Soft Peach / Apricot (25% / lg:col-span-3)        */}
                    {/* ---------------------------------------------------------- */}
                    <div className="lg:col-span-3 bg-[#ffe2ca] rounded-[32px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[300px] sm:min-h-[320px] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                        <div>
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-xs">
                                <TrendingUp className="w-3.5 h-3.5 text-slate-900" strokeWidth={2.2} />
                                <span>Score growth</span>
                            </div>

                            {/* Big Stat & Description */}
                            <div className="mt-5">
                                <span className="block text-4xl sm:text-[44px] font-extrabold text-slate-900 tracking-tight leading-none">
                                    340%
                                </span>
                                <p className="text-[12.5px] text-slate-700 font-medium leading-snug mt-2 max-w-[190px] line-clamp-2">
                                    {post2?.title ? post2.title : "Average rank improvement across multi-subject test series"}
                                </p>
                            </div>
                        </div>

                        {/* Bottom Wave Graphic with Peak Dot & 340% Badge */}
                        <div className="-mx-6 -mb-6 sm:-mx-7 sm:-mb-7 mt-4 pt-2 overflow-hidden rounded-b-[32px]">
                            <Link href={link2} className="block group">
                                <img 
                                    src="/uploads/pcp/bento_wave.png" 
                                    alt="340% Score Growth Wave Chart" 
                                    className="w-full h-auto block select-none pointer-events-none group-hover:scale-[1.02] transition-transform duration-300"
                                />
                            </Link>
                        </div>
                    </div>

                    {/* ---------------------------------------------------------- */}
                    {/* CARD 3: Soft Mint / Sage Green (25% / lg:col-span-3)      */}
                    {/* ---------------------------------------------------------- */}
                    <div className="lg:col-span-3 bg-[#d8f5df] rounded-[32px] p-6 sm:p-7 relative overflow-hidden flex flex-col justify-between min-h-[300px] sm:min-h-[320px] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                        <div>
                            {/* Pill Badge */}
                            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-slate-900 text-xs font-semibold shadow-xs">
                                <ShieldCheck className="w-3.5 h-3.5 text-slate-900" strokeWidth={2.2} />
                                <span>Trusted by rankers</span>
                            </div>

                            {/* Big Stat & Description */}
                            <div className="mt-5">
                                <span className="block text-4xl sm:text-[44px] font-extrabold text-slate-900 tracking-tight leading-none">
                                    7M+
                                </span>
                                <p className="text-[12.5px] text-slate-700 font-medium leading-snug mt-2 max-w-[190px] line-clamp-2">
                                    {post3?.title ? post3.title : "Aspirants reached through academic guides & career counseling"}
                                </p>
                            </div>
                        </div>

                        {/* Bottom Overlapping Avatars + Plus Badge */}
                        <div className="mt-6 pt-2 pb-1">
                            <Link href={link3} className="inline-block group">
                                <img 
                                    src="/uploads/pcp/bento_avatars_transparent.png" 
                                    alt="Trusted by rankers" 
                                    className="h-[38px] object-contain select-none pointer-events-none group-hover:scale-105 transition-transform duration-300"
                                />
                            </Link>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
