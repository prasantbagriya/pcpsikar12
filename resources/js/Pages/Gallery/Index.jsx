// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Camera,
    ChevronLeft,
    ChevronRight,
    Compass,
    Sparkles,
    X,
    ZoomIn,
} from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';

const SHOWCASE_WING_CARDS = [
    {
        id: 'cbt-lab',
        index: '01',
        title: '500+ NTA CBT Simulator Lab',
        subtitle: 'Real-time computer-based testing pods modeled on exact NTA exam interfaces.',
        category: 'CBT Labs & Doubt Desks',
        image: '/uploads/pcp/pcp_classroom_smart_board.png',
    },
    {
        id: 'doubt-desk',
        index: '02',
        title: '12-Hour Faculty Doubt Desks',
        subtitle: 'Same-day 1-on-1 concept clearance from 8:00 AM to 8:00 PM with permanent HODs.',
        category: 'CBT Labs & Doubt Desks',
        image: '/uploads/pcp/pcp_doubt_counter_mentoring.png',
    },
    {
        id: 'toppers-air1',
        index: '03',
        title: 'AIR 1 & Toppers Felicitation',
        subtitle: 'Celebrating historic regular-classroom All-India Ranks across NEET-UG & IIT-JEE.',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/NEET2024.jpg',
    },
    {
        id: 'hostel-study',
        index: '04',
        title: 'AC Residential Study Rooms',
        subtitle: 'Supervised, distraction-free residential study halls built for deep daily focus.',
        category: 'Hostel & Student Life',
        image: '/uploads/pcp/pcp_hostel_study_room.png',
    },
    {
        id: 'jaipur-sikar',
        index: '05',
        title: 'Sikar HQ & Jaipur Campus',
        subtitle: '100+ acre Palwas Road headquarters and Gopalpura Bypass academic center.',
        category: 'Campuses & Classrooms',
        image: '/uploads/pcp/PCPjaipur.webp',
    },
];

const GALLERY_CATEGORIES = [
    'All Photos',
    'Campuses & Classrooms',
    'CBT Labs & Doubt Desks',
    'Toppers & Felicitation',
    'Hostel & Student Life',
];

const GALLERY_PHOTOS = [
    {
        id: 1,
        title: 'Palwas Road 100+ Acre Headquarters',
        subtitle: 'Integrated academic blocks, residential hostels & sports arenas in Sikar',
        category: 'Campuses & Classrooms',
        image: '/uploads/pcp/pcp_sikar_campus_square.png',
        featured: true,
    },
    {
        id: 2,
        title: 'Interactive Smart-Board Lecture Hall',
        subtitle: 'Digital concept visualization taught by permanent resident IITian & Doctor HODs',
        category: 'Campuses & Classrooms',
        image: '/uploads/pcp/pcp_classroom_smart_board.png',
        featured: false,
    },
    {
        id: 3,
        title: '12-Hour Continuous Doubt Resolution Desk',
        subtitle: '8:00 AM to 8:00 PM same-day 1-on-1 backlog clearance with senior faculty',
        category: 'CBT Labs & Doubt Desks',
        image: '/uploads/pcp/pcp_doubt_counter_mentoring.png',
        featured: false,
    },
    {
        id: 4,
        title: 'Supervised AC Residential Study Hall',
        subtitle: 'Distraction-free late evening self-study ecosystem for NEET & IIT-JEE aspirants',
        category: 'Hostel & Student Life',
        image: '/uploads/pcp/pcp_hostel_study_room.png',
        featured: false,
    },
    {
        id: 5,
        title: 'PCP Jaipur Center — Gopalpura Bypass',
        subtitle: 'Bringing Sikar’s disciplined AIR-1 pedagogy to Rajasthan’s capital city',
        category: 'Campuses & Classrooms',
        image: '/uploads/pcp/PCPjaipur.webp',
        featured: false,
    },
    {
        id: 6,
        title: 'Historic NEET Classroom AIR 1 (720/720)',
        subtitle: 'Devesh Joshi felicitation celebrating a flawless score from regular Sikar classrooms',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/NEET2024.jpg',
        featured: true,
    },
    {
        id: 7,
        title: 'JEE Main 2026 — 6 of Sikar’s Top 11',
        subtitle: 'Navdeep Mann (99.9768 %tile) & regular classroom percentile achievers',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/JeeMain2026.webp',
        featured: false,
    },
    {
        id: 8,
        title: 'JEE Advanced 2026 — 4 Ranks Under AIR 800',
        subtitle: 'With Class XII integrated scholars entering IIT Bombay, Delhi, Roorkee & Kanpur',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/JeeAdv-2026.webp',
        featured: false,
    },
    {
        id: 9,
        title: 'NEET-UG 2026 — AIR 87 & 10 in Top-500',
        subtitle: 'Saurabh Agarwal (AIIMS New Delhi) & medical classroom rankers',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/Neet-2026.webp',
        featured: false,
    },
    {
        id: 10,
        title: 'Devesh Joshi — AIR 1 (AIIMS New Delhi)',
        subtitle: 'National medical topper mentored inside PCP Sikar regular classroom pods',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg',
        featured: false,
    },
    {
        id: 11,
        title: 'Vivek Gupta — AIR 225 (IIT Bombay)',
        subtitle: 'Sikar Coaching Topper from Super-50 residential IIT-JEE batch',
        category: 'Toppers & Felicitation',
        image: '/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg',
        featured: false,
    },
    {
        id: 12,
        title: 'PCP Excellence & Rankers Showcase',
        subtitle: '25+ years of building doctors, IITians, and national Olympiad scholars',
        category: 'Hostel & Student Life',
        image: '/uploads/pcp/results_hero_showcase.jpg',
        featured: false,
    },
];

export default function GalleryIndex({ meta }) {
    const [activeCategory, setActiveCategory] = useState('All Photos');
    const [lightboxIdx, setLightboxIdx] = useState(null);
    const [activeWingIdx, setActiveWingIdx] = useState(0);

    const filteredPhotos =
        activeCategory === 'All Photos'
            ? GALLERY_PHOTOS
            : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

    const activeLightboxPhoto =
        lightboxIdx !== null ? filteredPhotos[lightboxIdx] || GALLERY_PHOTOS[0] : null;

    useEffect(() => {
        if (lightboxIdx === null) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setLightboxIdx(null);
            if (e.key === 'ArrowRight') {
                setLightboxIdx((prev) => (prev + 1) % filteredPhotos.length);
            }
            if (e.key === 'ArrowLeft') {
                setLightboxIdx((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [lightboxIdx, filteredPhotos.length]);

    const handleShowcaseCardClick = (card) => {
        setActiveCategory(card.category);
        const grid = document.getElementById('gallery-grid');
        if (grid) {
            grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-[#2e0854] selection:text-white">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-1 pt-16 sm:pt-20">
                {/* ========================================================================= */}
                {/* 1. HERO SECTION — Editorial + Asymmetric Bento Photo Collage              */}
                {/* ========================================================================= */}
                <section
                    style={{
                        backgroundImage:
                            'radial-gradient(ellipse 70% 72% at 82% 28%, rgba(124, 58, 237, 0.14) 0%, rgba(167, 139, 250, 0.08) 46%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #fcfaff 75%, #ffffff 100%)',
                    }}
                    className="relative bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-purple-100/80 overflow-hidden"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            {/* Left Column: Brand Typography & Key Highlights */}
                            <div className="lg:col-span-6 space-y-5">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200/80 text-[#2e0854] text-xs font-bold uppercase tracking-wider shadow-2xs">
                                    <Camera className="w-3.5 h-3.5 text-[#2e0854]" />
                                    <span>PCP Sikar • Campus & Legacy Gallery</span>
                                </div>

                                <h1 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-black text-slate-900 tracking-tight leading-[1.1] m-0">
                                    Inside PCP Sikar:{' '}
                                    <span className="text-[#2e0854] underline decoration-[#2e0854]/30 decoration-4 underline-offset-8 inline-block">
                                        Life, Labs &amp; Legacy
                                    </span>
                                </h1>

                                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-xl m-0">
                                    Step inside our 100+ acre residential Sikar headquarters, 500+ terminal NTA CBT labs, 12-hour faculty doubt desks, and historic AIR 1 &amp; AIR 225 topper felicitation moments.
                                </p>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    <a
                                        href="#gallery-grid"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#2e0854] hover:bg-[#3b0764] text-white font-bold text-sm transition-all shadow-sm no-underline"
                                    >
                                        <span>Explore All Photos</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                    <Link
                                        href="/contact"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#f4f1fa] text-[#2e0854] border border-purple-200 font-bold text-sm transition-all no-underline"
                                    >
                                        <Compass className="w-4 h-4" />
                                        <span>Book a Campus Tour</span>
                                    </Link>
                                </div>

                                {/* Compact Metric Bar */}
                                <div className="grid grid-cols-3 gap-4 pt-5 border-t border-purple-100/90 max-w-lg">
                                    <div>
                                        <div className="text-xl sm:text-2xl font-black text-[#2e0854]">100+ Acres</div>
                                        <div className="text-[11px] font-bold text-slate-500">Residential Campus</div>
                                    </div>
                                    <div>
                                        <div className="text-xl sm:text-2xl font-black text-[#2e0854]">500+ Labs</div>
                                        <div className="text-[11px] font-bold text-slate-500">NTA CBT Terminals</div>
                                    </div>
                                    <div>
                                        <div className="text-xl sm:text-2xl font-black text-[#2e0854]">12 Hours</div>
                                        <div className="text-[11px] font-bold text-slate-500">Daily Doubt Desks</div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Asymmetric 3-Photo Bento Collage */}
                            <div className="lg:col-span-6">
                                <div className="grid grid-cols-12 gap-3.5 sm:gap-4 h-[340px] sm:h-[420px]">
                                    {/* Tall Left Card */}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveCategory('All Photos');
                                            setLightboxIdx(0);
                                        }}
                                        className="col-span-7 relative rounded-3xl overflow-hidden bg-[#2e0854] border border-purple-200/80 shadow-[0_22px_50px_-14px_rgba(46,8,84,0.22)] group cursor-pointer text-left p-0"
                                    >
                                        <img
                                            src="/uploads/pcp/pcp_sikar_campus_square.png"
                                            alt="PCP Sikar Palwas Road Campus"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#190332]/90 via-[#2e0854]/20 to-transparent" />
                                        <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 text-[#2e0854] text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                                            Palwas Road HQ
                                        </div>
                                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                                            <div>
                                                <div className="text-sm sm:text-base font-black text-white leading-tight">
                                                    Sikar Academic Headquarters
                                                </div>
                                                <div className="text-[11px] text-purple-200/90 mt-0.5">
                                                    100+ Acre Integrated Campus
                                                </div>
                                            </div>
                                            <span className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shrink-0">
                                                <ZoomIn className="w-4 h-4" />
                                            </span>
                                        </div>
                                    </button>

                                    {/* Right Stacked 2 Cards */}
                                    <div className="col-span-5 grid grid-rows-2 gap-3.5 sm:gap-4">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setActiveCategory('All Photos');
                                                setLightboxIdx(1);
                                            }}
                                            className="relative rounded-3xl overflow-hidden bg-[#2e0854] border border-purple-200/80 shadow-md group cursor-pointer text-left p-0"
                                        >
                                            <img
                                                src="/uploads/pcp/pcp_classroom_smart_board.png"
                                                alt="PCP Smart Classrooms"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#190332]/90 via-transparent to-transparent" />
                                            <div className="absolute bottom-3 left-3.5 right-3.5">
                                                <div className="text-xs sm:text-sm font-black text-white leading-tight">
                                                    Smart Classrooms &amp; CBT
                                                </div>
                                            </div>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setActiveCategory('All Photos');
                                                setLightboxIdx(5);
                                            }}
                                            className="relative rounded-3xl overflow-hidden bg-[#2e0854] border border-purple-200/80 shadow-md group cursor-pointer text-left p-0"
                                        >
                                            <img
                                                src="/uploads/pcp/NEET2024.jpg"
                                                alt="AIR 1 Felicitation"
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#190332]/90 via-transparent to-transparent" />
                                            <div className="absolute bottom-3 left-3.5 right-3.5">
                                                <div className="text-xs sm:text-sm font-black text-white leading-tight">
                                                    AIR 1 Celebration
                                                </div>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 2. ROVENA-INSPIRED "WHO WE ARE" EDITORIAL MANIFESTO SECTION               */}
                {/* ========================================================================= */}
                <section className="py-16 sm:py-24 lg:py-28 bg-[#faf9fd] border-b border-purple-100/70">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
                        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2e0854]">
                            <span className="w-2 h-2 rounded-full bg-[#6d28d9]" />
                            <span>Who we are</span>
                        </div>

                        <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-black text-slate-900 tracking-tight leading-[1.22] m-0">
                            We’re an academic powerhouse that believes disciplined mentorship and smart classrooms can create extraordinary scholars who inspire peers and achieve top All-India Ranks{' '}
                            <span className="text-[#2e0854]/60 italic font-extrabold">
                                every single year with lasting impact.
                            </span>
                        </h2>

                        <div className="pt-2">
                            <Link
                                href="/results"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2e0854] hover:bg-[#3b0764] text-white font-bold text-sm transition-all shadow-sm hover:-translate-y-0.5 no-underline"
                            >
                                <span>Explore Verified Results</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3. EXPANDING PHOTO ACCORDION (React Bits Pro Gallery-4 Inspired)          */}
                {/* ========================================================================= */}
                <section id="campus-wings-accordion" className="py-16 sm:py-24 bg-[#f4f1fa] overflow-hidden border-b border-purple-100/80">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Centered Editorial Heading */}
                        <div className="max-w-2xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
                            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#2e0854]">
                                <span className="w-2 h-2 rounded-full bg-[#6d28d9]" />
                                <span>Campus &amp; Academic Wings</span>
                            </div>
                            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight m-0">
                                Spaces for modern scholars that grow with purpose and{' '}
                                <span className="text-[#2e0854] italic">confidence</span>
                            </h2>
                        </div>

                        {/* Expanding Photo Accordion: Opens on Hover (Desktop), Stacked (Mobile) */}
                        <div className="flex flex-col lg:flex-row gap-3.5 lg:gap-3 lg:h-[490px]">
                            {SHOWCASE_WING_CARDS.map((card, idx) => {
                                const isActive = activeWingIdx === idx;
                                return (
                                    <button
                                        key={card.id}
                                        type="button"
                                        onMouseEnter={() => setActiveWingIdx(idx)}
                                        onFocus={() => setActiveWingIdx(idx)}
                                        onClick={() => handleShowcaseCardClick(card)}
                                        className={`group relative overflow-hidden rounded-3xl bg-[#2e0854] border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer text-left p-0 ${
                                            isActive
                                                ? 'h-[260px] sm:h-[310px] lg:h-full lg:flex-[3.4] border-purple-300/80 shadow-[0_24px_54px_-14px_rgba(46,8,84,0.34)]'
                                                : 'h-[150px] sm:h-[180px] lg:h-full lg:flex-[0.85] border-purple-200/50 shadow-md opacity-95 hover:opacity-100'
                                        }`}
                                    >
                                        <img
                                            src={card.image}
                                            alt={card.title}
                                            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                                                isActive ? 'scale-105' : 'scale-100 group-hover:scale-105'
                                            }`}
                                        />

                                        {/* Gradient Overlay */}
                                        <div
                                            className={`absolute inset-0 transition-opacity duration-500 ${
                                                isActive
                                                    ? 'bg-gradient-to-t from-[#16022c]/95 via-[#2e0854]/30 to-transparent'
                                                    : 'bg-gradient-to-t from-[#16022c]/90 via-[#2e0854]/45 to-[#2e0854]/20'
                                            }`}
                                        />

                                        {/* Top Index Pill */}
                                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                                            <span
                                                className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest uppercase backdrop-blur-md border transition-colors duration-300 ${
                                                    isActive
                                                        ? 'bg-[#ffc107] text-slate-950 border-amber-300'
                                                        : 'bg-white/15 text-white border-white/25'
                                                }`}
                                            >
                                                {card.index}
                                            </span>

                                            {isActive && (
                                                <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[10px] font-bold uppercase tracking-wider">
                                                    {card.category}
                                                </span>
                                            )}
                                        </div>

                                        {/* Collapsed Vertical Label (Desktop Only) */}
                                        {!isActive && (
                                            <div className="hidden lg:flex absolute inset-x-0 bottom-5 justify-center pointer-events-none">
                                                <span className="[writing-mode:vertical-rl] rotate-180 text-xs font-bold tracking-wider uppercase text-white/90 whitespace-nowrap max-h-[260px] overflow-hidden text-ellipsis">
                                                    {card.title}
                                                </span>
                                            </div>
                                        )}

                                        {/* Expanded Content (Always Visible on Mobile, Smoothly Revealed on Active Desktop Panel) */}
                                        <div
                                            className={`absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 transition-all duration-300 ${
                                                isActive
                                                    ? 'opacity-100 translate-y-0'
                                                    : 'opacity-100 lg:opacity-0 lg:translate-y-3 lg:pointer-events-none'
                                            }`}
                                        >
                                            <div className="space-y-1.5 max-w-lg">
                                                <h3 className="text-base sm:text-xl lg:text-2xl font-black text-white leading-tight m-0">
                                                    {card.title}
                                                </h3>
                                                <p className={`text-xs sm:text-sm text-purple-100/90 leading-snug m-0 ${isActive ? 'line-clamp-2' : 'hidden sm:line-clamp-1 lg:hidden'}`}>
                                                    {card.subtitle}
                                                </p>
                                            </div>

                                            <span className="w-10 h-10 rounded-xl bg-white/15 group-hover:bg-[#ffc107] text-white group-hover:text-slate-950 border border-white/30 group-hover:border-amber-300 backdrop-blur-md flex items-center justify-center shrink-0 transition-colors">
                                                <ArrowUpRight className="w-4 h-4" />
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 4. FILTERABLE FULL PHOTO GALLERY GRID                                     */}
                {/* ========================================================================= */}
                <section id="gallery-grid" className="py-14 sm:py-20 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-6 border-b border-purple-100">
                            <div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f1fa] text-[#2e0854] text-xs font-bold uppercase tracking-wider mb-2.5">
                                    <Sparkles className="w-3.5 h-3.5 text-[#2e0854]" />
                                    <span>Curated Visual Archive</span>
                                </span>
                                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-slate-900 tracking-tight m-0">
                                    Explore Campus &amp; <span className="text-[#2e0854]">Topper Moments</span>
                                </h2>
                            </div>

                            {/* Category Filter Tabs */}
                            <div className="flex items-center gap-2 overflow-x-auto lg:flex-wrap pb-1 no-scrollbar">
                                {GALLERY_CATEGORIES.map((cat) => {
                                    const active = activeCategory === cat;
                                    return (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => {
                                                setActiveCategory(cat);
                                                setLightboxIdx(null);
                                            }}
                                            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer shrink-0 border ${
                                                active
                                                    ? 'bg-[#2e0854] text-white border-[#2e0854] shadow-xs'
                                                    : 'bg-[#faf9fd] text-slate-700 border-purple-200/70 hover:bg-purple-50 hover:text-[#2e0854]'
                                            }`}
                                        >
                                            {cat}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Photo Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredPhotos.map((photo, idx) => (
                                <button
                                    key={photo.id}
                                    type="button"
                                    onClick={() => setLightboxIdx(idx)}
                                    className="group relative rounded-2xl overflow-hidden bg-[#faf9fd] border border-purple-200/70 hover:border-[#2e0854]/60 shadow-2xs hover:shadow-lg transition-all text-left cursor-pointer p-0 flex flex-col"
                                >
                                    <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-[#190332]">
                                        <img
                                            src={photo.image}
                                            alt={photo.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#190332]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#2e0854] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                                            {photo.category}
                                        </span>
                                        <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ZoomIn className="w-4 h-4" />
                                        </span>
                                    </div>
                                    <div className="p-4 sm:p-5 space-y-1">
                                        <h3 className="text-base font-black text-slate-900 group-hover:text-[#2e0854] transition-colors m-0 leading-snug">
                                            {photo.title}
                                        </h3>
                                        <p className="text-xs text-slate-600 m-0 leading-relaxed line-clamp-2">
                                            {photo.subtitle}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Full-Screen Interactive Lightbox Modal */}
            {activeLightboxPhoto && (
                <div
                    className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setLightboxIdx(null)}
                >
                    <div
                        className="relative max-w-5xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-purple-200/40"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxIdx(null)}
                            aria-label="Close gallery preview"
                            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/75 hover:bg-[#2e0854] text-white flex items-center justify-center cursor-pointer transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="relative bg-slate-950 flex items-center justify-center max-h-[72vh]">
                            <img
                                src={activeLightboxPhoto.image}
                                alt={activeLightboxPhoto.title}
                                className="max-h-[72vh] w-auto max-w-full object-contain"
                            />
                            {filteredPhotos.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setLightboxIdx(
                                                (lightboxIdx - 1 + filteredPhotos.length) % filteredPhotos.length
                                            )
                                        }
                                        aria-label="Previous photo"
                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2e0854] flex items-center justify-center shadow-lg cursor-pointer"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setLightboxIdx((lightboxIdx + 1) % filteredPhotos.length)
                                        }
                                        aria-label="Next photo"
                                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2e0854] flex items-center justify-center shadow-lg cursor-pointer"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </>
                            )}
                        </div>

                        <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                            <div>
                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f4f1fa] text-[#2e0854] text-[10px] font-bold uppercase tracking-wider mb-1">
                                    {activeLightboxPhoto.category}
                                </span>
                                <h3 className="text-lg font-black text-slate-900 m-0">
                                    {activeLightboxPhoto.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 m-0 mt-0.5">
                                    {activeLightboxPhoto.subtitle}
                                </p>
                            </div>
                            <div className="text-xs font-bold text-slate-400 shrink-0">
                                {lightboxIdx + 1} / {filteredPhotos.length}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <BlogFooter />
        </div>
    );
}
