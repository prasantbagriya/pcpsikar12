// @ts-nocheck
import React, { useState } from 'react';
import { Link, useForm } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Award,
    BookOpen,
    Building2,
    CheckCircle2,
    Clock,
    Compass,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
    PhoneCall,
    Quote,
    Send,
    ShieldCheck,
    Sparkles,
    Star,
    Stethoscope,
    Trophy,
    Users,
} from 'lucide-react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import SeoMeta from '../../NextComponents/SeoMeta';
import PcpFaqSection from '../HomeComponents/PcpFaqSection';
import QuorumStickySection from '../Results/QuorumStickySection';

const JAIPUR_KEY_HIGHLIGHTS = [
    'AIR-1 in NEET-UG (720/720)',
    '1:5 Selection Ratio in NEET',
    '1:3 Selection Ratio in JEE',
    'Discipline is the Key',
    'India’s Best Permanent Faculty',
    'Personalised Mentorship Guidance',
    'Customised Study Material',
    '12 Hours Daily Doubt Counters',
];

const JAIPUR_COURSES = [
    {
        id: 'neet-ug',
        wing: 'Medical Entrance Wing',
        title: 'NEET-UG Medical Division',
        classes: 'Class XI, XII (Integrated) & Target / Repeater (XIII)',
        badge: 'AIR-1 Proven Pedagogy',
        badgeStyle: 'bg-[#990100] text-white',
        icon: Stethoscope,
        summary:
            'Complete NCERT line-by-line mastery across Physics, Chemistry, Botany, and Zoology taught by Sikar’s senior Doctor & medical faculty team right at Gopalpura Bypass.',
        highlights: [
            'Daily NCERT revision drills & OMR speed calibration tests',
            '12-hour continuous faculty doubt counters (8:00 AM – 8:00 PM)',
            'Weekly AIIMS-level cumulative mock exams with error diary audits',
        ],
        href: '/courses/neet-ug',
        ctaLabel: 'Explore NEET-UG Program',
    },
    {
        id: 'iit-jee',
        wing: 'Engineering Wing',
        title: 'IIT-JEE (Main + Advanced)',
        classes: 'Class XI, XII & Super-50 Dropper / Target Batch',
        badge: '1:3 JEE Selection Track',
        badgeStyle: 'bg-[#FFCC00] text-[#280063]',
        icon: GraduationCap,
        summary:
            'High-intensity engineering coaching led by permanent IITian & NITian faculties, focused on early January Session-1 syllabus completion and multi-concept Advanced problem solving.',
        highlights: [
            'Curated Daily Practice Problems (DPPs) & modular workbooks',
            'Simulated NTA CBT online + offline test series analysis',
            'Small supervised mentor cohorts for top percentile conversion',
        ],
        href: '/Best-Coaching-for-JEE-in-Sikar',
        ctaLabel: 'Explore IIT-JEE Program',
    },
    {
        id: 'pre-foundation',
        wing: 'Early Foundation Wing',
        title: 'Pre-Foundation Care Programme',
        classes: 'Students Moving to Classes 7th, 8th, 9th & 10th',
        badge: 'Olympiads + Boards',
        badgeStyle: 'bg-[#E0DCFF] text-[#280063]',
        icon: Compass,
        summary:
            'Scientific early-stage aptitude development aligning school Board mastery with National Science/Math Olympiads (IOQM, NSEJS), NTSE, STSE, and future NEET/JEE tracks.',
        highlights: [
            'Conceptual Science & Mathematics bridge modules alongside school',
            'Regular scholarship assessments through P-SAT & Prince Olympiad',
            'Personal mentor tracking & periodic student-parent counseling',
        ],
        href: '/courses/pre-foundation',
        ctaLabel: 'Explore Pre-Foundation',
    },
];

// Matches QuorumStickySection props (category, indexLabel, title, summary, metric, metricLabel, image, linkLabel, linkHref)
const JAIPUR_FACILITIES_ITEMS = [
    {
        category: 'Gopalpura Classrooms',
        indexLabel: '01 / CAMPUS',
        title: 'Advanced & Fully Equipped AC Classrooms',
        summary:
            'Centrally air-conditioned, acoustic smart classrooms at Balaji Tower, Gopalpura Bypass bring the distraction-free, laser-focused Sikar classroom environment to Jaipur.',
        metric: 'Smart AC Rooms',
        metricLabel: 'Metro & Bypass connected center',
        image: '/uploads/pcp/pcp_classroom_smart_board.png',
        linkLabel: 'Explore Jaipur Courses',
        linkHref: '#jaipur-courses',
    },
    {
        category: '12-Hour Doubt Desks',
        indexLabel: '02 / DOUBTS',
        title: '12-Hour Continuous Faculty Doubt Counters',
        summary:
            'Permanent resident subject faculties man dedicated counters continuously from 8:00 AM to 8:00 PM so every student resolves Physics, Chemistry, Biology & Math doubts the same day.',
        metric: '8 AM – 8 PM',
        metricLabel: 'Same-day one-on-one resolution',
        image: '/uploads/pcp/pcp_doubt_counter_mentoring.png',
        linkLabel: 'Book Campus Visit',
        linkHref: '#jaipur-visit',
    },
    {
        category: '16-Hr Routine & Library',
        indexLabel: '03 / DISCIPLINE',
        title: 'Digital Libraries & 16-Hour Guided Study Routine',
        summary:
            'Structured daily academic scheduling backed by quiet digital and physical self-study libraries builds unbeatable consistency from classroom hours into evening revision.',
        metric: '16-Hr Blueprint',
        metricLabel: 'Digital library & reading discipline',
        image: '/uploads/pcp/pcp_hostel_study_room.png',
        linkLabel: 'See Study System',
        linkHref: '#jaipur-why-choose',
    },
    {
        category: 'Study Material & Tests',
        indexLabel: '04 / P-AITS',
        title: 'Customised Study Material & Mock Test Series',
        summary:
            'Custom-curated Sikar DPPs, NCERT line-by-line modules, and weekly P-AITS CBT/OMR mock tests calibrated precisely to student performance keep All-India rank progress transparent.',
        metric: 'P-AITS Mocks',
        metricLabel: 'Performance-tuned sheets & test analytics',
        image: '/uploads/pcp/student_writing_exam.jpg',
        linkLabel: 'Explore National Results',
        linkHref: '#jaipur-results',
    },
    {
        category: 'Residential, Sports & Security',
        indexLabel: '05 / HOLISTIC',
        title: 'Hostel Guidance, Sports Wellness & Priority Campus Security',
        summary:
            'Just like Sikar’s integrated Classes + Hostel + Mess + Sports ecosystem, our Gopalpura desk assists families with verified nearby residential hostels while enforcing biometric security & stress-free wellness.',
        metric: 'Priority Care',
        metricLabel: 'Safe monitored ecosystem & verified stay guidance',
        image: '/uploads/pcp/PCPjaipur.jpg',
        linkLabel: 'View Fee Structure',
        linkHref: '/fee-structure',
    },
];

const JAIPUR_EIGHT_FACILITIES = [
    'Advanced & Fully Equipped Classrooms',
    'Digital Libraries & Self-Study Hubs',
    '16 Hours Structured Study Routine',
    '12 Hours Continuous Doubt Counters',
    'Classes + Verified Hostel + Mess Ecosystem',
    'Sports Grounds, Coaches & Holistic Wellness',
    'Customised Study Material & Mock Tests',
    'Biometric & Campus Security is Priority',
];

const WHY_CHOOSE_PCP_JAIPUR = [
    {
        step: '01',
        title: 'Discipline is the Top Priority',
        desc: 'Zero-distraction classroom protocols, punctual biometric tracking, and structured attendance keep every aspirant focused throughout the session.',
    },
    {
        step: '02',
        title: '16 Hours Guided Study Routine',
        desc: 'Balanced classroom lectures, supervised practice slots, and structured self-study time eliminate wasted hours and late-night cramming.',
    },
    {
        step: '03',
        title: 'Performance-Customised Study Material',
        desc: 'Targeted DPPs, error logs, and concept sheets adapt continuously to each student’s test score trajectory.',
    },
    {
        step: '04',
        title: 'Close Monitoring & Individual Care',
        desc: 'Dedicated faculty mentors review test analytics student-by-student and coordinate regularly with parents.',
    },
    {
        step: '05',
        title: 'Stress-Free Classrooms & Mental Ability',
        desc: 'Concept-first clarity paired with aptitude workshops strengthens confidence, speed, and exam temperament under pressure.',
    },
    {
        step: '06',
        title: 'NEET AIR-1 Team & Highest Ratio',
        desc: 'Taught by the exact Sikar academic leadership behind NEET AIR 1 (720/720), 1:5 NEET ratio, and 1:3 JEE selection outcomes.',
    },
];

const SIKAR_LEGACY_PROOF = [
    {
        name: 'Devesh Joshi',
        rank: 'AIR 1 (720/720)',
        exam: 'NEET-UG 2024',
        note: 'All India Rank 1 Perfect Score • AIIMS New Delhi',
        image: '/uploads/pcp/NEET2024.jpg',
        href: '/results/neet',
    },
    {
        name: 'Vivek Gupta',
        rank: 'AIR 225',
        exam: 'JEE Advanced 2026',
        note: 'Sikar Coaching Topper • IIT Bombay CS Track',
        image: '/uploads/pcp/JeeAdv-2026.jpg',
        href: '/results/jee-advanced',
    },
    {
        name: 'Navdeep Mann',
        rank: '99.9768 %tile',
        exam: 'JEE Main 2026',
        note: 'Sikar Topper Alongside Class XII Boards',
        image: '/uploads/pcp/JeeMain2026.png',
        href: '/results/jee-mains/2026',
    },
    {
        name: 'Saurabh Agarwal',
        rank: 'AIR 87',
        exam: 'RE-NEET 2026',
        note: 'Top-100 All-India Rank • AIIMS New Delhi',
        image: '/uploads/pcp/Neet-2026.jpg',
        href: '/results/neet',
    },
];

const JAIPUR_TESTIMONIALS = [
    {
        name: 'Devesh Joshi • AIR-1 (720/720), NEET 2024',
        tag: 'National Topper',
        quote:
            'PCP Sikar played an important role in my success. The experienced teachers and precise guidance here helped me get AIR-1 in NEET. Now PCP Jaipur will also become an excellent option for JEE and NEET.',
    },
    {
        name: 'Rohan Sharma • 710/720, NEET 2024',
        tag: 'AIIMS Scholar',
        quote:
            'The course and test series of PCP Sikar helped me score 710/720. The personal guidance of the teachers here helped me succeed. PCP Jaipur brings this exact excellence to aspirants right in Jaipur.',
    },
    {
        name: 'Sajid Khan • 710/720, NEET 2024',
        tag: 'Medical Ranker',
        quote:
            'PCP Sikar gave me the right guidance, structured DPPs, and continuous doubt support to score 710/720 in NEET. PCP Jaipur gives students the exact same classroom quality and discipline as Sikar.',
    },
    {
        name: 'Rajesh Sharma • Parent (Mansarovar, Jaipur)',
        tag: 'Gopalpura Parent',
        quote:
            'Now our children can get Sikar’s strict routine, daily 8 AM to 8 PM doubt counters, and regular parent test progress updates right at Gopalpura Bypass without relocating away from home.',
    },
];

const JAIPUR_FAQ_CATEGORIES = [
    { id: 'all', label: 'All Questions' },
    { id: 'batches', label: 'Batches & Courses' },
    { id: 'campus', label: 'Gopalpura Center' },
    { id: 'admissions', label: 'Fees & Scholarships' },
];

const JAIPUR_FAQS = [
    {
        category: 'campus',
        q: 'Where is PCP Sikar’s Jaipur branch located and what are the office timings?',
        a: 'PCP Jaipur Campus is located at Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass, Jaipur, Rajasthan (302018). The admissions and counseling desk is open all 7 days from 8:30 AM to 7:30 PM. You can call 9610-57-2222 or 9610-83-2222.',
    },
    {
        category: 'batches',
        q: 'Which courses are offered at PCP Jaipur Gopalpura Bypass Center?',
        a: 'PCP Jaipur offers flagship classroom programs for NEET-UG (Classes 11th, 12th & Dropper/XIII Target), IIT-JEE Main + Advanced (Classes 11th, 12th & Dropper Target), and the Pre-Foundation Career Care Programme for Classes 7th, 8th, 9th, and 10th.',
    },
    {
        category: 'batches',
        q: 'Does PCP Jaipur follow the exact same academic system and test series as PCP Sikar?',
        a: 'Yes. PCP Jaipur brings Sikar’s AIR-1 proven curriculum, customised study material, 16-hour guided study discipline, All-India P-AITS test series, and dedicated 12-hour faculty doubt counters directly to Gopalpura Bypass.',
    },
    {
        category: 'admissions',
        q: 'What is the fee structure and can Jaipur students avail P-SAT merit scholarships?',
        a: 'Annual tuition, SMTS, installment schedule, and P-SAT / Board merit scholarships (up to 90%–100% fee waiver) follow PCP Sikar’s transparent unified fee policy. View full details on our Fee Structure page or present board marks at Balaji Tower.',
    },
    {
        category: 'campus',
        q: 'Does PCP Jaipur assist outstation students with verified hostels near Gopalpura?',
        a: 'Yes, our Gopalpura Bypass admissions counselors guide outstation families on verified residential hostels and dining options near Balaji Tower while keeping strict academic attendance monitoring.',
    },
];

export default function Jaipur({ meta }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    const [submittedLocally, setSubmittedLocally] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: 'jaipur-inquiry@pcpsikar.local',
        subject: 'PCP Jaipur Center Admission Inquiry (Gopalpura Bypass)',
        message: 'Program: NEET-UG (Medical) | Class: Class 11th | Requested callback from PCP Jaipur Desk.',
    });

    const [courseChoice, setCourseChoice] = useState('NEET-UG (Medical)');
    const [classChoice, setClassChoice] = useState('Class 11th');

    const handleSubmit = (e) => {
        e.preventDefault();
        const combinedMessage = `PCP Jaipur Inquiry — Course: ${courseChoice}, Class: ${classChoice}, Student: ${data.name}, Phone: ${data.phone}`;
        post(`${basePath}/contact`, {
            data: {
                ...data,
                message: combinedMessage,
            },
            preserveScroll: true,
            onSuccess: () => {
                setSubmittedLocally(true);
                reset('name', 'phone');
            },
        });
    };

    return (
        <div className="bg-white min-h-screen text-[#0f172a] font-sans flex flex-col selection:bg-[#FFCC00]/40 selection:text-[#280063]">
            <SeoMeta meta={meta} />
            <GlobalNavbar />

            <main className="flex-grow">
                {/* ========================================================================= */}
                {/* 1. HERO SHOWCASE + LIVE 8 HIGHLIGHTS BAR                                  */}
                {/* ========================================================================= */}
                <section
                    id="jaipur-hero"
                    style={{
                        backgroundColor: '#ffffff',
                        backgroundImage:
                            'radial-gradient(ellipse 68% 72% at 84% 25%, rgba(216, 204, 252, 0.55) 0%, rgba(224, 220, 255, 0.25) 48%, rgba(255, 255, 255, 0) 80%)',
                    }}
                    className="lcp-section relative pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-[#D8CCFC] overflow-hidden"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            <div className="lg:col-span-6 space-y-5">
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E0DCFF] border border-[#D8CCFC] text-[#280063] text-[13px] sm:text-sm font-medium">
                                    <MapPin className="w-4 h-4 text-[#990100]" />
                                    <span>PCP Sikar • Gopalpura Bypass Center, Jaipur</span>
                                </div>

                                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0f172a] leading-[1.14] m-0">
                                    Best JEE &amp; NEET Coaching in{' '}
                                    <span className="text-[#280063] underline decoration-[#FFCC00] decoration-4 underline-offset-8">
                                        Jaipur
                                    </span>{' '}
                                    — PCP Jaipur
                                </h1>

                                <p className="text-[#334155] leading-relaxed max-w-xl m-0">
                                    Backed by <strong>AIR-1 in NEET-UG</strong> and the highest selection ratio (<strong>1:5 in NEET, 1:3 in JEE</strong>), PCP Sikar brings its proven classroom system, permanent resident faculty, and 12-hour doubt resolution directly to <strong>Balaji Tower, Gopalpura Bypass, Jaipur</strong>.
                                </p>

                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    <a
                                        href="#jaipur-visit"
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#280063] text-white font-semibold text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <span>Book Jaipur Campus Visit</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </a>
                                    <a
                                        href="tel:+919610572222"
                                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm transition-colors no-underline shadow-sm"
                                    >
                                        <PhoneCall className="w-4 h-4" />
                                        <span className="tabular-nums">Helpline: 9610-57-2222</span>
                                    </a>
                                </div>

                                <div className="grid grid-cols-3 gap-3 pt-2">
                                    <div className="rounded-2xl bg-white border border-[#D8CCFC] p-3.5 shadow-2xs">
                                        <div className="text-base sm:text-xl font-extrabold text-[#280063]">25+ Years</div>
                                        <div className="text-[13px] font-medium text-[#334155] mt-0.5">Prince Eduhub Legacy</div>
                                    </div>
                                    <div className="rounded-2xl bg-white border border-[#D8CCFC] p-3.5 shadow-2xs">
                                        <div className="text-base sm:text-xl font-extrabold text-[#280063]">8 AM – 8 PM</div>
                                        <div className="text-[13px] font-medium text-[#334155] mt-0.5">12-Hr Doubt Desks</div>
                                    </div>
                                    <div className="rounded-2xl bg-[#E0DCFF] border border-[#D8CCFC] p-3.5 shadow-2xs">
                                        <div className="text-base sm:text-xl font-extrabold text-[#990100]">2026–27</div>
                                        <div className="text-[13px] font-medium text-[#280063] mt-0.5">Batches Open Now</div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:col-span-6">
                                <div className="relative rounded-3xl bg-[#E0DCFF]/60 border border-[#D8CCFC] p-4 sm:p-5 shadow-md">
                                    <div className="rounded-2xl overflow-hidden bg-white border border-[#D8CCFC] aspect-[16/10]">
                                        <img
                                            src="/uploads/pcp/PCPjaipur.webp"
                                            alt="PCP Sikar Jaipur Center at Balaji Tower Gopalpura Bypass"
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                e.currentTarget.src = '/uploads/pcp/PCPjaipur.jpg';
                                            }}
                                        />
                                    </div>
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
                                        <div className="flex items-center gap-2 text-[13px] font-medium text-[#280063]">
                                            <Building2 className="w-4 h-4 text-[#990100]" />
                                            <span>Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass</span>
                                        </div>
                                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] font-medium">
                                            <Sparkles className="w-3.5 h-3.5" />
                                            <span>Open All 7 Days</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Live Section 1 Trust Strip (8 Core Promises) */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 pt-2">
                            {JAIPUR_KEY_HIGHLIGHTS.map((highlight) => (
                                <div
                                    key={highlight}
                                    className="rounded-xl bg-[#E0DCFF]/55 border border-[#D8CCFC] px-3 py-2.5 flex items-center gap-2 text-[13px] font-medium text-[#280063]"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-[#990100] shrink-0" />
                                    <span className="leading-snug">{highlight}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 2. DARK PURPLE IMPACT BAR (Matches Home Page PcpStatsBanner)              */}
                {/* ========================================================================= */}
                <section id="jaipur-impact" className="py-10 bg-white">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-[#280063] text-white p-7 sm:p-10 shadow-xl">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-7 border-b border-white/15">
                                <div className="lg:col-span-5">
                                    <h2 className="text-2xl sm:text-3xl font-extrabold m-0">
                                        Sikar’s Legacy <span className="text-[#FFCC00]">Now in Jaipur</span>
                                    </h2>
                                </div>
                                <div className="lg:col-span-7">
                                    <p className="text-[#E0DCFF] m-0">
                                        Bringing PCP-Prince’s classroom discipline, permanent faculty depth, and tested JEE &amp; NEET frameworks directly to Jaipur families.
                                    </p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-7">
                                <div>
                                    <div className="text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums">10,000+</div>
                                    <div className="text-sm font-semibold text-white mt-1">Selections in NEET</div>
                                    <div className="text-[13px] text-[#D8CCFC] mt-0.5">Doctors produced nationwide</div>
                                </div>
                                <div>
                                    <div className="text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums">5,000+</div>
                                    <div className="text-sm font-semibold text-white mt-1">Selections in IIT &amp; NIT</div>
                                    <div className="text-[13px] text-[#D8CCFC] mt-0.5">Engineering qualifiers</div>
                                </div>
                                <div>
                                    <div className="text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums">1 : 3 &amp; 1 : 5</div>
                                    <div className="text-sm font-semibold text-white mt-1">JEE &amp; NEET Ratios</div>
                                    <div className="text-[13px] text-[#D8CCFC] mt-0.5">Focused selection efficiency</div>
                                </div>
                                <div>
                                    <div className="text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums">12 Hrs</div>
                                    <div className="text-sm font-semibold text-white mt-1">Daily Doubt Counters</div>
                                    <div className="text-[13px] text-[#D8CCFC] mt-0.5">8:00 AM – 8:00 PM faculty support</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3. ABOUT PCP-PRINCE & DIRECTOR VISION (Live Section 3)                    */}
                {/* ========================================================================= */}
                <section id="jaipur-director" className="py-12 sm:py-16 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-[#E0DCFF]/45 border border-[#D8CCFC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div className="lg:col-span-7 space-y-4">
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium">
                                    <ShieldCheck className="w-4 h-4 text-[#990100]" />
                                    <span>About PCP-Prince • Beyond Selections, Aim for Top Ranks</span>
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0">
                                    Prince Eduhub’s Proven Ecosystem Directly in <span className="text-[#280063]">Jaipur</span>
                                </h2>
                                <p className="text-[#334155] leading-relaxed m-0">
                                    PCP (Prince Career Pioneer) is part of <strong>Prince Eduhub</strong>—a leading educational group in India encompassing premier CBSE schools, degree colleges, and competitive academies led by Chairman <strong>Dr. Piyush Sunda</strong>. Having transformed Sikar into India’s standout education hub with AIR-1 in NEET-UG and thousands of JEE/NEET selections, PCP-Prince now serves Jaipur with the exact same academic culture.
                                </p>
                                <div className="flex flex-wrap items-center gap-3 pt-1">
                                    <Link
                                        href={`${basePath}/about-us`}
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#280063] hover:underline no-underline"
                                    >
                                        <span>Read About Prince Eduhub 25-Year Legacy</span>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Link>
                                    <span className="text-[#D8CCFC]">•</span>
                                    <Link
                                        href={`${basePath}/fee-structure`}
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#990100] hover:underline no-underline"
                                    >
                                        <span>View Transparent Fee Structure &amp; Scholarships</span>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                                <div className="rounded-2xl bg-white border border-[#D8CCFC] p-5 space-y-1.5">
                                    <div className="text-2xl font-extrabold text-[#280063]">25+ Years</div>
                                    <div className="text-[13px] font-medium text-[#334155]">Prince Eduhub academic governance across Rajasthan</div>
                                </div>
                                <div className="rounded-2xl bg-white border border-[#D8CCFC] p-5 space-y-1.5">
                                    <div className="text-2xl font-extrabold text-[#990100]">1 : 5 Ratio</div>
                                    <div className="text-[13px] font-medium text-[#334155]">NEET-UG selection conversion discipline</div>
                                </div>
                                <div className="rounded-2xl bg-white border border-[#D8CCFC] p-5 space-y-1.5">
                                    <div className="text-2xl font-extrabold text-[#280063]">CBSE + Boards</div>
                                    <div className="text-[13px] font-medium text-[#334155]">Integrated school + competitive synergy</div>
                                </div>
                                <div className="rounded-2xl bg-[#280063] text-white p-5 space-y-1.5">
                                    <div className="text-2xl font-extrabold text-[#FFCC00]">Balaji Tower</div>
                                    <div className="text-[13px] font-medium text-[#E0DCFF]">Prime Gopalpura Bypass coaching landmark</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 4. COURSES OFFERED AT JAIPUR CENTER (NEET, IIT-JEE & PRE-FOUNDATION)      */}
                {/* ========================================================================= */}
                <section id="jaipur-courses" className="py-14 sm:py-16 bg-[#E0DCFF]/45 border-y border-[#D8CCFC] scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium mb-2.5">
                                    <BookOpen className="w-4 h-4 text-[#990100]" />
                                    <span>Courses at Gopalpura Bypass</span>
                                </div>
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0">
                                    Classroom Programs at <span className="text-[#280063]">PCP Jaipur</span>
                                </h2>
                            </div>
                            <Link
                                href={`${basePath}/fee-structure`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#D8CCFC] text-[#280063] font-semibold text-sm no-underline hover:bg-[#E0DCFF] transition-colors shrink-0"
                            >
                                <span>Inspect Session 2026–27 Fee Structure</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {JAIPUR_COURSES.map((course) => {
                                const Icon = course.icon;
                                return (
                                    <article
                                        key={course.id}
                                        className="rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6 transition-all"
                                    >
                                        <div className="space-y-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium">
                                                    <Icon className="w-3.5 h-3.5" />
                                                    <span>{course.wing}</span>
                                                </span>
                                                <span className={`px-3 py-1 rounded-full text-[13px] font-medium ${course.badgeStyle}`}>
                                                    {course.badge}
                                                </span>
                                            </div>

                                            <div>
                                                <h3 className="text-xl sm:text-2xl font-bold text-[#0f172a] m-0">
                                                    {course.title}
                                                </h3>
                                                <div className="text-sm font-medium text-[#280063] mt-1">
                                                    {course.classes}
                                                </div>
                                            </div>

                                            <p className="text-[#334155] leading-relaxed m-0">
                                                {course.summary}
                                            </p>

                                            <ul className="space-y-2.5 text-[#1e293b] list-none p-0 m-0 pt-2 border-t border-[#E0DCFF]">
                                                {course.highlights.map((hl, i) => (
                                                    <li key={i} className="flex items-start gap-2">
                                                        <CheckCircle2 className="w-4 h-4 text-[#280063] shrink-0 mt-1" />
                                                        <span>{hl}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="flex items-center gap-3 pt-2">
                                            <Link
                                                href={`${basePath}${course.href}`}
                                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] text-white font-semibold text-sm transition-colors no-underline"
                                            >
                                                <span>{course.ctaLabel}</span>
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 5. FACILITIES IN PCP JAIPUR (Fixed QuorumStickySection + 8 Pillars)       */}
                {/* ========================================================================= */}
                <QuorumStickySection
                    id="jaipur-facilities"
                    eyebrow="Gopalpura Infrastructure & Support"
                    heading="Facilities at PCP Jaipur Center"
                    subtitle="PCP leaves no stone unturned for student focus—combining AC smart rooms, digital libraries, 16-hour guided study discipline, 12-hour doubt counters, and priority safety."
                    ctaLabel="Schedule campus visit"
                    ctaHref="#jaipur-visit"
                    items={JAIPUR_FACILITIES_ITEMS}
                    bgClass="bg-white"
                />

                {/* Complete 8-Facility Checklist Strip */}
                <section className="pb-12 bg-white">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-[#E0DCFF]/45 border border-[#D8CCFC] p-6 sm:p-8">
                            <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] mb-4 m-0">
                                Complete PCP Jaipur Student Ecosystem Highlights
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                                {JAIPUR_EIGHT_FACILITIES.map((facility, idx) => (
                                    <div
                                        key={facility}
                                        className="rounded-2xl bg-white border border-[#D8CCFC] p-4 flex items-start gap-2.5"
                                    >
                                        <span className="w-6 h-6 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] font-medium flex items-center justify-center shrink-0">
                                            {idx + 1}
                                        </span>
                                        <span className="text-sm font-medium text-[#0f172a] leading-snug">
                                            {facility}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 6. REASONS TO CHOOSE PCP JAIPUR OVER OTHER COACHINGS (Live Section 5)      */}
                {/* ========================================================================= */}
                <section id="jaipur-why-choose" className="py-14 sm:py-16 bg-[#E0DCFF]/40 border-y border-[#D8CCFC] scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        <div className="max-w-3xl space-y-3">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium">
                                <ShieldCheck className="w-4 h-4 text-[#990100]" />
                                <span>PCP-Prince Jaipur Advantage</span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0">
                                Reasons to Choose <span className="text-[#280063]">PCP Jaipur</span> Over Other Coachings
                            </h2>
                            <p className="text-[#334155] m-0">
                                PCP-Prince Jaipur stands apart from crowded coaching factories by delivering high-accountability teaching, individual mentorship, and a stress-free daily study structure.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {WHY_CHOOSE_PCP_JAIPUR.map((reason) => (
                                <div
                                    key={reason.step}
                                    className="rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-6 space-y-3 transition-all shadow-2xs"
                                >
                                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium">
                                        Pillar {reason.step}
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-bold text-[#0f172a] m-0">
                                        {reason.title}
                                    </h3>
                                    <p className="text-[#334155] leading-relaxed m-0">
                                        {reason.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 7. P-SAT & PRINCE OLYMPIAD SCHOLARSHIPS BANNER                            */}
                {/* ========================================================================= */}
                <section id="jaipur-scholarships" className="py-12 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="rounded-3xl bg-[#280063] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                            <div className="space-y-3 max-w-2xl">
                                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFCC00] text-[#280063] text-[13px] sm:text-sm font-medium">
                                    <Award className="w-4 h-4" />
                                    <span>P-SAT &amp; Prince Olympiad Merit Concessions</span>
                                </span>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-white m-0">
                                    Up to 90%–100% Tuition Waiver for Meritorious Jaipur Students
                                </h2>
                                <p className="text-[#E0DCFF] m-0">
                                    Appear in the P-SAT Scholarship Test at our Gopalpura Bypass Center or apply directly with your Class 10th / 12th Board marks &amp; JEE/NEET scores to unlock instant fee concessions.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 shrink-0">
                                <Link
                                    href={`${basePath}/fee-structure#scholarship-calculator`}
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm no-underline"
                                >
                                    <span>Open Scholarship Calculator</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 8. RESULT OF PCP SIKAR / NATIONAL TOPPERS (Live Section 8)                */}
                {/* ========================================================================= */}
                <section id="jaipur-results" className="py-14 sm:py-16 bg-[#E0DCFF]/45 border-y border-[#D8CCFC] scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium mb-2.5">
                                    <Trophy className="w-4 h-4 text-[#990100]" />
                                    <span>Result of PCP Sikar (NEET • JEE • Olympiad)</span>
                                </div>
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0">
                                    National Toppers <span className="text-[#280063]">From PCP Classrooms</span>
                                </h2>
                            </div>
                            <Link
                                href={`${basePath}/results`}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#280063] hover:underline no-underline"
                            >
                                <span>Explore Complete Results Archive</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {SIKAR_LEGACY_PROOF.map((topper) => (
                                <Link
                                    key={topper.name}
                                    href={`${basePath}${topper.href}`}
                                    className="group rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-5 shadow-2xs hover:shadow-lg transition-all no-underline flex flex-col justify-between gap-4"
                                >
                                    <div className="flex items-center gap-3.5">
                                        <img
                                            src={topper.image}
                                            alt={topper.name}
                                            className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-[#D8CCFC] shrink-0"
                                            loading="lazy"
                                        />
                                        <div>
                                            <span className="inline-block px-3 py-0.5 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] font-medium">
                                                {topper.rank}
                                            </span>
                                            <div className="text-base font-bold text-[#0f172a] mt-1">
                                                {topper.name}
                                            </div>
                                            <div className="text-[13px] font-medium text-[#990100]">{topper.exam}</div>
                                        </div>
                                    </div>
                                    <div className="pt-3 border-t border-[#E0DCFF] flex items-center justify-between text-[13px] font-medium text-[#334155]">
                                        <span className="truncate">{topper.note}</span>
                                        <ArrowUpRight className="w-4 h-4 text-[#280063] shrink-0" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 9. HEAR FROM TOPPERS, PARENTS & STUDENTS (Live Section 6)                 */}
                {/* ========================================================================= */}
                <section id="jaipur-testimonials" className="py-14 sm:py-16 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                        <div className="max-w-2xl space-y-2">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium">
                                <Users className="w-4 h-4 text-[#990100]" />
                                <span>Hear from Toppers, Parents &amp; Students</span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0">
                                Voices of Trust for <span className="text-[#280063]">PCP Jaipur</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                            {JAIPUR_TESTIMONIALS.map((item) => (
                                <div
                                    key={item.name}
                                    className="rounded-3xl bg-white border border-[#D8CCFC] p-6 shadow-2xs flex flex-col justify-between gap-5"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium">
                                                {item.tag}
                                            </span>
                                            <div className="flex gap-0.5 text-[#FFCC00] shrink-0">
                                                {[...Array(5)].map((_, sIdx) => (
                                                    <Star key={sIdx} className="w-3.5 h-3.5 fill-[#FFCC00]" />
                                                ))}
                                            </div>
                                        </div>
                                        <Quote className="w-5 h-5 text-[#280063]" />
                                        <p className="text-[#334155] leading-relaxed m-0">
                                            “{item.quote}”
                                        </p>
                                    </div>
                                    <div className="pt-3 border-t border-[#E0DCFF] text-sm font-semibold text-[#0f172a]">
                                        {item.name}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 10. JAIPUR CAMPUS LOCATION, HELPLINE, MAP & COUNSELING FORM               */}
                {/* ========================================================================= */}
                <section id="jaipur-visit" className="py-14 sm:py-20 bg-white border-t border-[#D8CCFC] scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                            <div className="lg:col-span-6 rounded-3xl bg-[#E0DCFF]/55 border border-[#D8CCFC] p-6 sm:p-8 flex flex-col justify-between gap-6">
                                <div className="space-y-4">
                                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] sm:text-sm font-medium">
                                        <MapPin className="w-4 h-4" />
                                        <span>Contact Dials &amp; Gopalpura Bypass Address</span>
                                    </span>

                                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0">
                                        PCP Jaipur <span className="text-[#280063]">Admissions &amp; Counseling Desk</span>
                                    </h2>

                                    <div className="space-y-3 text-sm text-[#1e293b]">
                                        <div className="flex items-start gap-2.5">
                                            <Building2 className="w-4 h-4 text-[#990100] shrink-0 mt-1" />
                                            <span>
                                                <strong>Address:</strong> PCP-Prince, Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass, Jaipur, Rajasthan — 302018
                                            </span>
                                        </div>
                                        <div className="flex items-start gap-2.5">
                                            <Phone className="w-4 h-4 text-[#280063] shrink-0 mt-1" />
                                            <span>
                                                <strong>Helplines:</strong>{' '}
                                                <a href="tel:+919610572222" className="font-semibold text-[#280063] hover:underline">9610-57-2222</a>
                                                {' / '}
                                                <a href="tel:+919610832222" className="font-semibold text-[#280063] hover:underline">9610-83-2222</a>
                                            </span>
                                        </div>
                                        <div className="flex items-start gap-2.5">
                                            <Mail className="w-4 h-4 text-[#280063] shrink-0 mt-1" />
                                            <span>
                                                <strong>Email:</strong>{' '}
                                                <a href="mailto:pcpjaipur1@gmail.com" className="font-semibold text-[#280063] hover:underline">pcpjaipur1@gmail.com</a>
                                            </span>
                                        </div>
                                        <div className="flex items-start gap-2.5">
                                            <Clock className="w-4 h-4 text-[#280063] shrink-0 mt-1" />
                                            <span>
                                                <strong>Hours:</strong> 8:30 AM – 7:30 PM (Monday to Sunday)
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="rounded-2xl overflow-hidden border border-[#D8CCFC] bg-white h-56">
                                        <iframe
                                            title="PCP Jaipur Gopalpura Bypass Map"
                                            src="https://maps.google.com/maps?q=Balaji%20Tower%20Gopalpura%20Bypass%20Jaipur&t=&z=14&ie=UTF8&iwloc=&output=embed"
                                            className="w-full h-full border-0"
                                        />
                                    </div>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=Balaji+Tower+Gopalpura+Bypass+Jaipur"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-[#280063] hover:underline no-underline"
                                    >
                                        <span>Open Exact Directions in Google Maps</span>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            <div className="lg:col-span-6 rounded-3xl bg-white border-2 border-[#280063] p-6 sm:p-8 shadow-sm flex flex-col justify-center">
                                <div className="space-y-2.5 mb-6">
                                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFCC00] text-[#280063] text-[13px] sm:text-sm font-medium">
                                        <Award className="w-4 h-4" />
                                        <span>Session 2026–27 • Jaipur Admissions</span>
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-bold text-[#0f172a] m-0">
                                        Request Free Academic Counseling
                                    </h3>
                                    <p className="text-[#334155] m-0">
                                        Speak directly with senior PCP Jaipur academic counselors regarding NEET/JEE/Foundation batch timings, fees, and P-SAT scholarship discounts.
                                    </p>
                                </div>

                                {submittedLocally ? (
                                    <div className="rounded-2xl bg-[#E0DCFF]/60 border border-[#D8CCFC] p-6 text-center space-y-3">
                                        <div className="w-12 h-12 rounded-full bg-[#280063] text-[#FFCC00] flex items-center justify-center mx-auto">
                                            <CheckCircle2 className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-lg font-bold text-[#0f172a] m-0">
                                            Jaipur Inquiry Received!
                                        </h4>
                                        <p className="text-[#334155] m-0">
                                            Thank you! Our Gopalpura Bypass admissions counselor will call you within 15–30 minutes.
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setSubmittedLocally(false)}
                                            className="px-5 py-2.5 rounded-xl bg-[#280063] text-white text-sm font-semibold cursor-pointer"
                                        >
                                            Submit Another Inquiry
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-semibold text-[#0f172a] mb-1.5">
                                                Student Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="Enter student name"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a] focus:border-[#280063]"
                                            />
                                            {errors.name && <div className="text-[13px] text-[#990100] mt-1">{errors.name}</div>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold text-[#0f172a] mb-1.5">
                                                Mobile Number (Parent / Student) *
                                            </label>
                                            <input
                                                type="tel"
                                                required
                                                placeholder="10-digit mobile number"
                                                value={data.phone}
                                                onChange={(e) => setData('phone', e.target.value)}
                                                className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a] focus:border-[#280063]"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-semibold text-[#0f172a] mb-1.5">
                                                    Course Stream
                                                </label>
                                                <select
                                                    value={courseChoice}
                                                    onChange={(e) => setCourseChoice(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a]"
                                                >
                                                    <option value="NEET-UG (Medical)">NEET-UG (Medical)</option>
                                                    <option value="IIT-JEE (Main + Adv)">IIT-JEE (Main + Adv)</option>
                                                    <option value="Pre-Foundation (7th–10th)">Pre-Foundation (7th–10th)</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-[#0f172a] mb-1.5">
                                                    Target Class
                                                </label>
                                                <select
                                                    value={classChoice}
                                                    onChange={(e) => setClassChoice(e.target.value)}
                                                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a]"
                                                >
                                                    <option value="Class 11th">Class 11th</option>
                                                    <option value="Class 12th">Class 12th</option>
                                                    <option value="Dropper / Target Batch">Dropper / Target Batch</option>
                                                    <option value="Class 7th–10th">Class 7th–10th</option>
                                                </select>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#280063] text-white font-semibold text-sm cursor-pointer shadow-sm"
                                        >
                                            <Send className="w-4 h-4 text-[#FFCC00]" />
                                            <span>{processing ? 'Submitting...' : 'Confirm Jaipur Center Callback'}</span>
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 11. JAIPUR CAMPUS FAQS (100% Visible PcpFaqSection)                       */}
                {/* ========================================================================= */}
                <PcpFaqSection
                    items={JAIPUR_FAQS}
                    categories={JAIPUR_FAQ_CATEGORIES}
                    bgClass="bg-[#E0DCFF]/45"
                    showTrustHighlights={true}
                    title={
                        <>
                            PCP Jaipur Center —{' '}
                            <span className="text-[#280063] underline decoration-[#FFCC00] decoration-4 underline-offset-4">
                                Frequently Asked Questions
                            </span>
                        </>
                    }
                    subtitle="Quick answers regarding Gopalpura Bypass classroom batches, timings, Sikar faculty continuity, and P-SAT scholarships."
                />
            </main>

            <BlogFooter />
        </div>
    );
}
