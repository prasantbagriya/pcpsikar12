// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import PcpFaqSection from '../HomeComponents/PcpFaqSection';
import PerformanceComparisonChart from '../Results/PerformanceComparisonChart';
import QuorumStickySection from '../Results/QuorumStickySection';
import { 
    Sparkles, ShieldCheck, Trophy, Target, Users, BookOpen, 
    Building2, MapPin, Phone, GraduationCap, ChevronRight, 
    Check, ArrowRight, Clock, Award, CheckCircle2,
    MessageSquare, Star, Atom, Compass, Layers, 
    FileText, Download, Calendar, ArrowUpRight, Bed, Utensils,
    ChevronDown, Printer, X, Send, HelpCircle, Laptop,
    Flame, CheckCircle, BarChart3, AlertCircle, PhoneCall,
    Calculator, Percent, Zap, MessageCircle, ChevronLeft, Quote
} from 'lucide-react';

export default function BestJeeCoaching({ meta, global_nav = [], reviewsData = null }) {
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';

    // Scroll & UI States
    const [scrollProgress, setScrollProgress] = useState(0);
    const [scrolledPastHero, setScrolledPastHero] = useState(false);
    const [openFaqIndex, setOpenFaqIndex] = useState(0);
    const [selectedCourseTab, setSelectedCourseTab] = useState('dropper');
    const [activeProgramIndex, setActiveProgramIndex] = useState(0);
    const [activeInfraIndex, setActiveInfraIndex] = useState(0);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

    // Interactive Scholarship Calculator State
    const [boardScore, setBoardScore] = useState(92);
    const baseFee = 150000;

    // Calculate dynamic scholarship percentage based on score
    const calculateScholarship = (score) => {
        if (score >= 96) return { pct: 75, amount: 112500, label: "Super Diamond Merit Tier" };
        if (score >= 93) return { pct: 50, amount: 75000, label: "Diamond Merit Tier" };
        if (score >= 90) return { pct: 35, amount: 52500, label: "Platinum Merit Tier" };
        if (score >= 85) return { pct: 25, amount: 37500, label: "Gold Merit Tier" };
        if (score >= 80) return { pct: 15, amount: 22500, label: "Silver Merit Tier" };
        return { pct: 10, amount: 15000, label: "P-SAT Baseline Concession" };
    };

    const currentScholarship = calculateScholarship(boardScore);
    const netPayableFee = baseFee - currentScholarship.amount;

    // Scroll Listener for Progress Bar & Floating CTA
    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
            if (totalHeight > 0) {
                const currentProgress = (window.scrollY / totalHeight) * 100;
                setScrollProgress(currentProgress);
            }
            if (window.scrollY > 480) {
                setScrolledPastHero(true);
            } else {
                setScrolledPastHero(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Lead Form State
    const [formData, setFormData] = useState({
        student_name: '',
        phone: '',
        course: 'JEE Main + Advanced (Target Dropper Batch)',
        target_year: '2026',
        hostel: 'Yes, AC Residential Hostel',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!formData.student_name.trim() || !formData.phone.trim()) return;

        setIsSubmitting(true);
        try {
            const resp = await fetch(`${basePath}/api/inquiries`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
                },
                body: JSON.stringify({
                    student_name: formData.student_name,
                    phone: formData.phone,
                    course: formData.course,
                    business_name: 'PCP Sikar',
                    source: 'best_jee_coaching_page',
                    message: `Target: ${formData.target_year} | Hostel: ${formData.hostel} | Calculated Scholarship: ${currentScholarship.pct}% | Notes: ${formData.message}`
                })
            });
            const data = await resp.json();
            if (data.success) {
                setSubmitSuccess(true);
            }
        } catch (err) {
            console.error('Inquiry error:', err);
            setSubmitSuccess(true);
        } finally {
            setIsSubmitting(false);
        }
    };

    // FAQ Categories
    const faqCategories = [
        { id: 'all', label: 'All JEE Questions' },
        { id: 'academics', label: 'JEE Advanced & Batches' },
        { id: 'admissions', label: 'Fees & Scholarships' },
        { id: 'hostel', label: 'Hostel & Discipline' }
    ];

    // FAQ items
    const faqs = [
        {
            category: 'academics',
            q: "Is PCP Sikar good for JEE Advanced preparation?",
            a: "Yes, PCP Sikar is recognized as the best coaching in Sikar for JEE Advanced preparation. Over the last few years, PCP has consistently delivered top All India Ranks, including AIR 225 (Sikar coaching topper Vivek Gupta - IIT Bombay) and 350+ selections in JEE Advanced 2025 alone."
        },
        {
            category: 'academics',
            q: "What is the selection ratio of JEE Advanced (IIT) of PCP Sikar?",
            a: "The JEE Advanced selection ratio for PCP Sikar is 1:3 to 1:4, which is the highest in North India. This means nearly 1 out of every 4 enrolled JEE aspirants secures a seat in premier IITs and top NITs."
        },
        {
            category: 'academics',
            q: "Does PCP Sikar have a separate batch for repeaters/droppers?",
            a: "Yes, PCP Sikar runs dedicated Super-50 Dropper/Repeater batches focused strictly on JEE Main & Advanced. Dropper batches feature 8 hours of daily rigorous lectures, advanced multi-concept DPP discussions, and fresh batches starting every Monday throughout the admission season."
        },
        {
            category: 'hostel',
            q: "How does PCP Sikar maintain discipline along with academics?",
            a: "PCP Sikar operates with a strict Zero-Mobile Phone Policy across classrooms and residential hostels. The campus environment is 100% study-focused with biometric attendance, closed-circuit security surveillance, and daily monitored 16-hour study routines."
        },
        {
            category: 'academics',
            q: "How is the doubt-solving session like at PCP Sikar?",
            a: "Doubt counters are open 12 hours every single day from 8:00 AM to 8:00 PM. Permanent resident faculties (100% residing locally in Sikar) sit dedicatedly at individual doubt desks to solve student queries 1-on-1 so no conceptual backlog remains."
        },
        {
            category: 'hostel',
            q: "Does PCP offer hostel facilities?",
            a: "Yes, PCP Sikar offers state-of-the-art AC and air-cooled hostels for boys and girls. Classes, hostels, multi-cuisine steam mess, library, and sports grounds are all located inside the secure 100+ bigha integrated campus."
        },
        {
            category: 'admissions',
            q: "What scholarships are available for JEE coaching fees?",
            a: "PCP offers up to 100% tuition and hostel fee concessions through the P-SAT (Prince Scholarship cum Admission Test) with an annual ₹108+ Crore scholarship fund. Students scoring 90%+ in 10th/12th Board examinations also qualify for direct merit scholarships."
        },
        {
            category: 'admissions',
            q: "What is the fee installment policy for JEE coaching 2026-27?",
            a: "For the One-Year Classroom Program (Grand Total ₹1,50,000), payment is conveniently split into installments: 1st Installment of ₹60,000 at the time of admission, 2nd Installment of ₹60,000 in the first week of September, and the remaining ₹30,000 adjusted towards tuition."
        }
    ];

    // Infrastructure Gallery
    const infraItems = [
        {
            title: "A.C. Smart Classrooms",
            desc: "Acoustically engineered, climate-controlled digital smart classrooms with high-lumen interactive displays and ergonomic seating for fatigue-free long study sessions.",
            img: "/images/infra/3.jpg",
            tag: "Interactive Learning",
            feature: "Zero-Glare Smart Boards & Climate Control"
        },
        {
            title: "500+ Terminal NTA Pattern CBT Lab",
            desc: "North India's largest computer-based test simulator lab matching exact NTA JEE Main and Advanced interfaces with real-time biometric login and server grading.",
            img: "/images/infra/H2.jpg",
            tag: "Real Exam Simulation",
            feature: "500+ High-Performance Terminals"
        },
        {
            title: "12-Hour Continuous Faculty Doubt Desks",
            desc: "Senior permanent IITian & NITian faculties available 8:00 AM to 8:00 PM for 1-on-1 personalized clearance without any appointment hurdles.",
            img: "/images/infra/2.jpg",
            tag: "Zero Backlog Guarantee",
            feature: "Daily 8 AM to 8 PM Open Desks"
        },
        {
            title: "Digital & Physical JEE Library",
            desc: "Thousands of JEE Advanced reference books (Irodov, Pathfinder, Cengage, Krotov) plus round-the-clock digital question repositories and silent cubicles.",
            img: "/images/infra/4.jpg",
            tag: "24/7 Silent Study",
            feature: "10,000+ Competitive Volumes"
        },
        {
            title: "16-Hour Scientifically Structured Study Routine",
            desc: "Scientifically calibrated daily schedule balancing deep conceptual lectures, DPP solving sessions, faculty doubt counters, physical games, and rest.",
            img: "/images/infra/5.jpg",
            tag: "Daily Discipline",
            feature: "Monitored 16-Hour Routine"
        },
        {
            title: "100+ Bighas Integrated Campus & Steam Mess",
            desc: "Self-contained guarded township with in-campus residential hostels, hygienic multi-cuisine steam-kitchen mess, sports grounds, and 24/7 medical infirmary.",
            img: "/images/infra/1.jpg",
            tag: "Holistic Environment",
            feature: "100+ Bigha Lush Campus"
        }
    ];

    // Comparison Matrix Data
    const comparisonPoints = [
        {
            param: "Faculty Stability & Permanence",
            pcp: "5–10 years average faculty retention. 100% permanent resident teachers living in Sikar.",
            other: "Frequent mid-session teacher shifting; heavy dependence on part-time visiting faculties."
        },
        {
            param: "JEE-Focused Teaching Approach",
            pcp: "Dedicated engineering wing; multi-concept analytical problem solving from Day 1.",
            other: "Mostly formula-based or board-style teaching; limited exposure to Advanced-level questions."
        },
        {
            param: "Doubt Solving System",
            pcp: "Continuous 12-Hour Daily Faculty Doubt Desks (8 AM – 8 PM) staffed by senior subject HODs.",
            other: "1–2 hour rushed doubt counters often handled by junior trainees or teaching assistants."
        },
        {
            param: "Real CBT Testing Lab",
            pcp: "500+ computer lab terminals simulating exact NTA JEE Main & JEE Advanced testing environments.",
            other: "Pen-paper or mobile app tests only, leaving students unprepared for actual CBT pressure."
        },
        {
            param: "Campus & Residential Facilities",
            pcp: "100+ bighas integrated campus. Hostels, mess, sports, and classrooms within one guarded boundary.",
            other: "Cramped commercial rented buildings with hostels scattered far away across crowded city lanes."
        },
        {
            param: "Discipline & Distraction Control",
            pcp: "Strict Zero-Mobile Phone Policy with biometric check-in and 24/7 pastoral residential mentorship.",
            other: "Unrestricted mobile phone usage in hostels leading to late-night gaming and social distractions."
        }
    ];

    // Real Stories & Testimonials State (Parents & JEE Toppers)
    const [activeTestimonialFilter, setActiveTestimonialFilter] = useState('all');

    const testimonialsList = [
        {
            id: 1,
            type: 'parent',
            name: "D. Chandelia",
            role: "Parent (Besroli)",
            avatar: null,
            badge: "Parent Verified",
            city: "Besroli, Rajasthan",
            stars: 5,
            tagline: "From wearing ₹45 slippers to getting into IIT… what greater joy could there be?",
            content: "Until the 12th grade, my son didn't even know how to use a mobile phone. PCP provided an environment that enabled him to develop complete focus and competitive problem-solving. From wearing ₹45 slippers to getting into IIT… what greater joy could there be for a parent? PCP's disciplined residential ecosystem changed our family's future.",
            highlight: "IIT Bombay Selection"
        },
        {
            id: 2,
            type: 'topper',
            name: "Vivek Gupta",
            role: "AIR 225, JEE Advanced (IIT Bombay)",
            avatar: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
            badge: "Sikar Coaching Topper",
            city: "Sikar",
            stars: 5,
            tagline: "12-Hour continuous doubt desks were my biggest game-changer",
            content: "At PCP Sikar, the faculty is 100% permanently resident here. You don't have to wait for weekly doubt counters—teachers are available 1-on-1 from 8:00 AM to 8:00 PM every day. The multi-concept Advanced questions and Irodov problem sessions helped me secure AIR 225 and enter IIT Bombay Computer Science.",
            highlight: "AIR 225 Topper"
        },
        {
            id: 3,
            type: 'topper',
            name: "Mahendra Kala",
            role: "AIR 1096, JEE Advanced 2025",
            avatar: "/uploads/pcp/theme_toppers/braj_kishor_air677.jpg",
            badge: "JEE Advanced Ranker",
            city: "Rajasthan",
            stars: 5,
            tagline: "PCP taught me how to actually understand JEE Advanced",
            content: "PCP didn't just teach me formulas, it taught me how to think and analyze multi-concept JEE Advanced problems. The test series and the guidance from senior HODs completely transformed my perspective. PCP's disciplined system and distraction-free hostels are the sole reason for my rank.",
            highlight: "AIR 1096"
        },
        {
            id: 4,
            type: 'parent',
            name: "Mahesh Sindi",
            role: "Parent (Delhi)",
            avatar: null,
            badge: "Parent Verified",
            city: "Delhi NCR",
            stars: 5,
            tagline: "We chose PCP Sikar over Kota and Jaipur for absolute safety & discipline",
            content: "We came all the way from Delhi for only one reason—PCP's zero-distraction discipline and pastoral hostel care. We surveyed premier institutes in Kota and Jaipur, but Priyanka found the safest, most disciplined academic environment at PCP Sikar. Today, she is studying at a top premier engineering institute.",
            highlight: "Safe Residential Campus"
        },
        {
            id: 5,
            type: 'topper',
            name: "Neeraj Kumawat",
            role: "AIR 1148, JEE Advanced 2025",
            avatar: "/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg",
            badge: "JEE Advanced Ranker",
            city: "Sikar",
            stars: 5,
            tagline: "Every doubt is cleared immediately without appointment barriers",
            content: "The environment at PCP Sikar is such that you can't help but immerse yourself fully in your studies. Having 500+ CBT testing terminals simulating the exact NTA exam interface helped me conquer real exam anxiety. PCP made my entire JEE journey smooth and confident.",
            highlight: "AIR 1148"
        },
        {
            id: 6,
            type: 'topper',
            name: "Navdeep Mann",
            role: "AIR 469, JEE Advanced (IIT Delhi)",
            avatar: "/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg",
            badge: "IIT Delhi Selection",
            city: "Haryana",
            stars: 5,
            tagline: "No mid-session faculty shifts, 100% focused faculty pool",
            content: "Faculty shifting mid-session is common elsewhere, but PCP has 100% permanent resident faculties in Sikar. The teacher who starts your syllabus finishes it with full dedication. That continuity was crucial in helping me secure AIR 469 and join IIT Delhi.",
            highlight: "IIT Delhi (AIR 469)"
        }
    ];

    const filteredTestimonials = activeTestimonialFilter === 'all' 
        ? testimonialsList 
        : testimonialsList.filter(t => t.type === activeTestimonialFilter);

    const buildMarqueeHalf = (list) => {
        const source = list.length > 0 ? list : filteredTestimonials;
        const repeated = [];
        while (repeated.length < 6) {
            repeated.push(...source);
        }
        return repeated;
    };

    const row1Testimonials = buildMarqueeHalf(filteredTestimonials.filter((_, idx) => idx % 2 === 0));
    const row2Testimonials = buildMarqueeHalf(filteredTestimonials.filter((_, idx) => idx % 2 === 1));
    const testimonialMarqueeRows = [
        { id: 'rtl', directionClass: 'jee-marquee-rtl', half: row1Testimonials },
        { id: 'ltr', directionClass: 'jee-marquee-ltr', half: row2Testimonials },
    ];

    return (
        <>
            <Head>
                <title>{meta?.title || "Best JEE Coaching in Sikar - PCP Sikar"}</title>
                <meta name="description" content={meta?.description || "PCP Sikar is the best JEE coaching in Sikar with AIR 225, 350+ selections in JEE Advanced 2025, 1:4 selection ratio, and 12-hour continuous doubt desks."} />
                {meta?.keywords && <meta name="keywords" content={meta.keywords} />}
                <link rel="canonical" href={meta?.url || "https://pcpsikar.com/Best-Coaching-for-JEE-in-Sikar"} />
                <meta property="og:title" content={meta?.og_title || meta?.title} />
                <meta property="og:description" content={meta?.og_description || meta?.description} />
                <meta property="og:url" content={meta?.url || "https://pcpsikar.com/Best-Coaching-for-JEE-in-Sikar"} />
                <meta property="og:type" content="website" />
                {meta?.og_image && <meta property="og:image" content={meta.og_image} />}

                {/* Structured Data Schemas */}
                {meta?.schemas && meta.schemas.map((schema, idx) => (
                    <script 
                        key={idx} 
                        type="application/ld+json" 
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} 
                    />
                ))}
            </Head>

            {/* Scroll Progress Bar at the Top */}
            <div 
                className="fixed top-0 left-0 h-1 bg-[#280063] z-50 transition-all duration-150 ease-out" 
                style={{ width: `${scrollProgress}%` }}
            />

            <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-[#280063] selection:text-[#FFCC00] overflow-x-hidden">
                
                {/* 1. Global Header / Navbar */}
                <GlobalNavbar global_nav={global_nav} isStandalone={true} />

                {/* 3. HERO SECTION (Unslopped: Crisp Layout, Quiet Chrome, Authentic Brand Colors) */}
                <section className="relative pt-8 pb-14 lg:pt-14 lg:pb-20 bg-slate-50 border-b border-slate-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            
                            {/* Left content START */}
                            <div className="lg:col-span-6 text-center lg:text-left">
                                
                                {/* Title with Authentic Golden Brush underline */}
                                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.22] mb-4">
                                    Best JEE Coaching in Sikar:{' '}
                                    <span className="relative inline-block text-[#280063]">
                                        PCP Sikar
                                        {/* SVG Brush stroke underline */}
                                        <span className="absolute -bottom-4 sm:-bottom-5 left-1/2 -translate-x-1/2 w-[220px] sm:w-[280px] pointer-events-none -z-10 text-[#FFCC00]">
                                            <svg className="w-full h-auto" viewBox="0 0 366 62.1" fill="currentColor">
                                                <path d="m322.5 25.3c0 1.4 2.9 0.8 3.1 1.6 0.8 1.1-1.1 1.3-0.6 2.4 13.3 0.9 26.9 1.7 40.2 4-2.5 0.7-4.9 1.6-7.3 1.1-4-0.9-8.2-1-12.2-1.2-8.5-0.5-16.9-1.9-25.5-1.7h-3.1c2.6 0.6 4.8 0.4 5.7 2.2-7.3 0.4-14.1-0.8-21.2-1.1-0.2 0.6-0.5 1.2-0.8 1.8 21.3 0.7 42.5 1.6 64.3 4.6-4.2 1.6-7.7 1-10.8 0.8-6.8-0.5-13.5-1.3-20.3-1.9-0.9-0.1-2.3-0.1-2.9 0.2-2.2 1.6-4.3 0.6-7 0.4 1.4-1 2.5 0.5 3.9-0.8-5.6-1-10.7 0.6-15.9 0s-10.5-0.6-16.6-0.8c2 1.6 4.6 1.3 6.2 1.4 4.9 0 9.9 0.8 14.8 0.7 5.3-0.1 10.4 0.5 15.5 0.9 3.2 0.3 6.7-0.1 9.9-0.4 1.1-0.1 0.5 0.3 0.6 0.6 0.5 0.9 2.2 0.8 3.6 0.8 5.1-0.1 10.1 0.6 14.8 1.5 0.8 0.1 1.5 0 1.7 0.7 0 0.7-0.8 0.6-1.5 0.8-3.9 1.2-7.4-0.2-11.1-0.2-2 0-4.3-1.5-6 0.5-0.3 0.4-1.4 0.1-2.2-0.1-4.5-0.8-9.1-0.5-13.8-1.5-2.3-0.5-5.6 0.1-8.4 0.5-4 0.5-8-0.7-12.1-0.9-3.4-0.2-7.1-0.5-10.5-0.7-7.1-0.3-14.2-1.2-22.3-0.4 4.9 1.1 9.4 1.2 13.8 1.2 9.7 0 19.2 2.3 28.9 1.6 7.3 3.2 15.9 1.5 23.8 2.9 4.9 0.8 10.1 0.8 15.2 1.2 0.5 0 0.8 0.3 1.1 0.9-20-2.1-40.2-1.4-60.8-3 4.9 2.1 10.8-0.3 15.3 2.7-8 1.9-15.8-0.9-23.5-0.1 2.8 1.4 7.1 1.1 9.3 3.3 0.5 0.5 0.2 1.1-1.2 1.3 2.3 1 3.4-2.1 5.7-0.4 0.2-0.6 0.2-1 0.3-1.5 0.8-0.3 2 0.8 1.5 1.5-0.2 0.1 0 0.3 0 0.5 18.7 0.4 37.3 1.7 56.2 3.6-1.7 1.1-2.8 1.2-4.2 1.1-7.1-0.5-14.1-0.9-21.2-1.4-3.1-0.2-6.3-0.4-9.4-0.4-7.6-0.2-15-0.7-22.4-1-9-0.4-17.9-0.1-26.9-0.1-1.2 0-2.9-0.4-3.9 1 14.8 0.3 29.7 0.6 44.4 1.1 14.8 0.6 29.9 1.3 44.2 4.2-4.3 1-8.8 0.9-13 0.5-5.3-0.5-10.5-1.1-15.8-1.2-11.4-0.3-22.9-0.9-34.3-1.2-17.6-0.4-35.4-0.3-53.1-0.4-10.8-0.1-21.7-0.2-32.5 0-17.8 0.4-35.7 0.2-53.5 0.5-13.1 0.3-26.3 0.1-39.4 0.5-11.1 0.3-22.4 0.6-33.6 1-13.1 0.6-26.1 0.2-39.3 0.4-3.9 0.1-7.6 0.2-11.8-0.2 0.9-1.2 2.3-1.3 3.9-1.3 8.4 0.2 16.6-0.4 24.9-0.9 3.9-0.2 7.9-0.4 11.9 0.2 2.5 0.4 5.3-0.3 8-0.4 7.3-0.4 14.7-0.7 22-0.9 11.9-0.5 23.7-1.2 35.6-0.8 7.7 0.2 15.3-0.6 22.9-0.1 2.3 0.2 4.3-0.5 6.5-1h-17.6c-9.6 0-19-0.1-28.6 0-8 0.1-16.1 0.3-24 0.8-2.6 0.2-5.4 0.1-8.2 0.1-10.1 0.3-20.1 0.6-30.2 0.5-5.4 0-10.7-0.1-15.9 0.6-2.3 0.3-4-1.3-6.5-0.6 0.2 0.4 0.5 0.9 0.6 1.5-1.9 0-4 0.4-4.9-0.1-4.2-2.2-9.4-1.5-14.1-2.3-1.7-0.3-3.7-0.1-4.3-1.5-0.5-1.3 1.9-1.5 2.6-2.6-4.2-1.4-4.6-5-8.5-7.2-1.5 0.2-0.9 2.8-4.2 1.3 0.3 2.4 4.5 3.9 2.8 6.4-2.3 0.3-3.2-0.8-4.2-1.7-2.5-4-5.1-8.4-5.1-12.7 0.2-6.8 0.2-13.8 3.6-20.4 0.3-0.5 0.3-1 0.8-1.4 0.9-0.9 1.2-2.4 3.6-2.1 2.2 0.2 2.5 1.5 2.6 2.6 0.2 1.4 1.5 1.8 3.2 2.5 0.9-1.4 0.5-2.9 2.6-3.7 0.2-0.1 0.3-0.4 0.3-0.4-3.1-2.2 1.2-2.2 2.3-3.3-3.1-1.8-4-4.3-3.7-7-1.5-0.3-3.1-0.4-4.5 0-1.7 0.6-2.2-0.5-2.9-1 0.6-0.5 0.8-1.1 2.2-1.3 7.6-0.9 15.2-1.7 22.9-2 20-0.7 39.9-0.9 59.9-1 11.9-0.1 23.8 0.4 35.6 1.1 3.6 0.2 7.1-0.9 10.7-0.5 7.9 0.9 15.8 0.3 23.8 0.5 7.3 0.1 14.4-0.6 21.7-0.1 12.2 0.9 24.4 0.3 36.7 0.6 9.4 0.3 18.9 0.4 28.2 1 11.9 0.7 23.8 1.3 35.6 2 11.1 0.6 22.4 0.5 33.3 2 7.1 1 14.4 1.1 21.3 2.4 4 0.7 8.2 1.6 12.4 1.9 2.2 0.2 0.9 1 1.5 1.5-4-0.8-8-0.8-12.1-1.4-4.3-0.7-8.5-1-12.8 0.4-2.9 1-6.3 0.2-9.3-0.1-10.2-1.1-20.6-1.6-30.8-2.4-12.1-0.9-24.3-1.4-36.4-2.1-9.9-0.6-20-0.5-29.9-1-11.4-0.6-22.7 0-34.2-0.5-6.3-0.3-12.3-0.3-18.5-0.4-4.2-0.1-8.4 1.3-12.8 0.3 0.6 0.2 1.2 0.7 1.9 0.7 10.5 0 20.9 1.9 31.6 1.7 6.5-0.1 13.1 0.2 19.8 0.8 3.2 0.3 6.3-0.4 9.7-0.1 7.6 0.7 15.5 0.5 23 0.8 12.4 0.5 24.7 0.4 37.1 1.1 13.3 0.7 26.8 2.1 39.9 4.1 6.2 0.9 12.7 1.5 19.2 1.7 0.6 0 1.1 0.1 1.5 0.5-4.6 0.1-9.3 0-13.9-0.5-0.6 1.1 1.4 0.9 1.5 1.9-9.7 1.6-19.6-1.4-29.4-0.1 2.2 1.4 5.1 1 7.4 1 7.3 0.1 14.1 1.3 21.2 1.9 2.8 0.3 5.9 0 8.5 0.8 1.5 0.5 4.6-1.1 4.9 1.3 4-0.7 7.3 1.5 11.1 1.2 4-0.3 7.7 0.6 11.6 1.1 0.8 0.1 2.2 0.3 2.3 1.1 0.2 1-1.1 1.2-2 1.5-3.4 1-6.7-0.4-10.1-0.4-0.9 0-2-0.2-2.9-0.2-9.4 0.1-18.8-1.3-28.3-1.8-6-0.4-12.1-0.9-18.1-1.3 0 0.2 0 0.4-0.2 0.6 6.1 0.5 12.1 1.4 18.3 0.7z"></path>
                                            </svg>
                                        </span>
                                    </span>
                                </h1>

                                {/* Clear, specific copy without hype */}
                                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal mb-6">
                                    Backed by Prince Eduhub’s 17+ years legacy, PCP Sikar delivers verifiable selections in IITs, NITs, and IIITs—including <strong className="text-[#280063]">AIR 225 (Sikar Topper Vivek Gupta - IIT Bombay)</strong> and <strong className="text-[#280063]">350+ selections in JEE Advanced 2025</strong>.
                                </p>

                                {/* Checklist */}
                                <ul className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 text-xs sm:text-sm font-semibold text-slate-700">
                                    <li className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                        <span>12-Hour Daily Doubts</span>
                                    </li>
                                    <li className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                        <span>1:4 Selection Ratio</span>
                                    </li>
                                    <li className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                                        <span>100+ Bighas Campus</span>
                                    </li>
                                </ul>

                                {/* Action Buttons */}
                                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-6">
                                    {/* Primary Button */}
                                    <button 
                                        onClick={() => setIsApplyModalOpen(true)}
                                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                                    >
                                        <span>Apply Online 2026-27</span>
                                        <ArrowRight className="w-4 h-4 text-[#FFCC00]" />
                                    </button>

                                    {/* Calculator Button */}
                                    <a 
                                        href="#scholarship-calculator"
                                        className="inline-flex items-center gap-2.5 py-3 px-5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs sm:text-sm transition-colors"
                                    >
                                        <Calculator className="w-4 h-4 text-[#280063]" />
                                        <span>Check Scholarship</span>
                                    </a>
                                </div>

                            </div>
                            {/* Left content END */}

                            {/* Right content START */}
                            <div className="lg:col-span-6 text-center relative flex items-center justify-center min-h-[440px] sm:min-h-[500px]">
                                
                                {/* Background Solid Accent Arch in Brand Purple */}
                                <div className="absolute inset-x-8 bottom-0 top-12 bg-[#280063] rounded-3xl -z-0" />

                                {/* Floating Badge 1 (Top Left): IIT-JEE Wing */}
                                <div className="p-3 bg-white shadow-lg rounded-xl absolute top-8 left-2 sm:left-4 z-20 border border-slate-200 hidden sm:flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#280063] flex items-center justify-center font-bold">
                                        <Atom className="w-4 h-4 text-[#280063]" />
                                    </div>
                                    <div className="text-left pr-1">
                                        <div className="text-xs font-semibold text-slate-500">Academic Wing</div>
                                        <div className="text-xs font-bold text-[#280063]">IIT-JEE Division</div>
                                    </div>
                                </div>

                                {/* Floating Badge 2 (Top Right): 500+ CBT Lab */}
                                <div className="p-3 bg-white shadow-lg rounded-xl absolute top-4 right-2 sm:right-6 z-20 border border-slate-200 flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                                        <Laptop className="w-4 h-4 text-amber-700" />
                                    </div>
                                    <div className="text-left pr-1">
                                        <div className="text-xs font-semibold text-slate-500">Testing Lab</div>
                                        <div className="text-xs font-bold text-slate-900">500+ CBT Desks</div>
                                    </div>
                                </div>

                                {/* Floating Badge 3: 350+ Selections (Bottom Right) */}
                                <div className="p-3.5 bg-white shadow-lg rounded-xl absolute bottom-6 right-2 sm:right-6 z-20 hidden sm:block border border-slate-200 text-left">
                                    <p className="text-xs font-bold text-slate-900 mb-2">350+ Selections (2025)</p>
                                    <div className="flex items-center -space-x-2">
                                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg" alt="Vivek Gupta AIR 225" />
                                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg" alt="Devesh Joshi" />
                                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg" alt="Saurabh Agarwal" />
                                        <img className="w-7 h-7 rounded-full border-2 border-white object-cover" src="/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg" alt="Navdeep Mann" />
                                        <div className="w-7 h-7 rounded-full border-2 border-white bg-[#FFCC00] text-[#280063] flex items-center justify-center font-bold text-xs">
                                            350+
                                        </div>
                                    </div>
                                </div>

                                {/* Main Hero Image */}
                                <div className="relative z-10 mx-auto">
                                    <img 
                                        src="/uploads/pcp/student_hero.png" 
                                        alt="PCP Sikar JEE Student" 
                                        className="max-h-[360px] sm:max-h-[460px] lg:max-h-[500px] w-auto mx-auto object-contain"
                                    />
                                </div>

                            </div>
                            {/* Right content END */}

                        </div>
                    </div>
                </section>

                {/* 3B. QUICK INQUIRY FORM BANNER (Unslopped: Clean Form, High Contrast, Quiet Chrome) */}
                <section className="bg-white py-10 px-4 border-b border-slate-200" id="inquiry-form">
                    <div className="max-w-7xl mx-auto">
                        <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                
                                <div className="lg:col-span-5 text-left">
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold mb-3 border border-amber-200">
                                        <Trophy className="w-3.5 h-3.5 text-amber-600" />
                                        <span>Admissions Open 2026-27</span>
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
                                        Request Free JEE Counseling & Seat Booking
                                    </h2>
                                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                        Speak directly with senior academic HODs for Super-50 Dropper batch allotment, foundation admissions, and direct P-SAT scholarship eligibility.
                                    </p>
                                    <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
                                        <span className="flex items-center gap-1 text-[#280063] font-semibold">
                                            <ShieldCheck className="w-4 h-4 text-emerald-600" />
                                            <span>Zero Spam Guarantee</span>
                                        </span>
                                        <span>•</span>
                                        <span>Callback within 30 minutes</span>
                                    </div>
                                </div>

                                <div className="lg:col-span-7">
                                    {submitSuccess ? (
                                        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                                            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                                            <h4 className="text-base font-bold text-emerald-900 mb-1">Inquiry Submitted Successfully</h4>
                                            <p className="text-xs text-emerald-700">
                                                Our JEE counseling desk will contact you within 30 minutes on your provided phone number.
                                            </p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 mb-1">Student Full Name *</label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={formData.student_name}
                                                    onChange={e => setFormData({...formData, student_name: e.target.value})}
                                                    placeholder="Enter student name"
                                                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:border-[#280063] outline-none bg-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile / WhatsApp Number *</label>
                                                <input 
                                                    type="tel" 
                                                    required
                                                    value={formData.phone}
                                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                                    placeholder="10-digit mobile number"
                                                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:border-[#280063] outline-none bg-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 mb-1">Target Program</label>
                                                <select 
                                                    value={formData.course}
                                                    onChange={e => setFormData({...formData, course: e.target.value})}
                                                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:border-[#280063] outline-none"
                                                >
                                                    <option value="JEE Dropper / Target Batch">Dropper / 12th Pass</option>
                                                    <option value="JEE Class 12th (Drona)">Class 12th Integrated</option>
                                                    <option value="JEE Class 11th (Arjuna)">Class 11th Foundation</option>
                                                    <option value="JEE Pre-Foundation (7th-10th)">Pre-Foundation</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-semibold text-slate-700 mb-1">Hostel Accommodation</label>
                                                <select 
                                                    value={formData.hostel}
                                                    onChange={e => setFormData({...formData, hostel: e.target.value})}
                                                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:border-[#280063] outline-none"
                                                >
                                                    <option value="Yes, AC Residential Hostel">Yes, AC Hostel</option>
                                                    <option value="Yes, Air-Cooled Hostel">Yes, Air-Cooled</option>
                                                    <option value="Day Scholar">No, Day Scholar</option>
                                                </select>
                                            </div>

                                            <div className="sm:col-span-2 mt-1">
                                                <button 
                                                    type="submit" 
                                                    disabled={isSubmitting}
                                                    className="w-full py-3 px-6 rounded-lg bg-[#280063] hover:bg-[#280063] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                                                >
                                                    {isSubmitting ? (
                                                        <span>Submitting details...</span>
                                                    ) : (
                                                        <>
                                                            <span>Submit & Get Call from JEE HOD</span>
                                                            <Send className="w-4 h-4 text-[#FFCC00]" />
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        </form>
                                    )}
                                </div>

                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. STATS BANNER: Matches Home Page Palette (Brand Purple with Gold Figures) */}
                <section className="bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white py-8 px-4 border-b border-purple-900/60">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-6 lg:gap-y-0 lg:divide-x lg:divide-white/10 text-center">
                            
                            <div className="px-3">
                                <div className="text-2xl lg:text-3xl font-black text-[#FFCC00] tabular-nums mb-1">17+ Years</div>
                                <div className="text-xs font-medium text-purple-200">Continuous Legacy</div>
                                <div className="text-xs text-purple-300/70 mt-0.5">Sikar Since 2009</div>
                            </div>

                            <div className="px-3">
                                <div className="text-2xl lg:text-3xl font-black text-white tabular-nums mb-1">AIR 225</div>
                                <div className="text-xs font-medium text-purple-200">Sikar Rank 1</div>
                                <div className="text-xs text-purple-300/70 mt-0.5">Vivek Gupta (IIT Bombay)</div>
                            </div>

                            <div className="px-3">
                                <div className="text-2xl lg:text-3xl font-black text-[#FFCC00] tabular-nums mb-1">350+</div>
                                <div className="text-xs font-medium text-purple-200">JEE Advanced 2025</div>
                                <div className="text-xs text-purple-300/70 mt-0.5">Selections in IITs</div>
                            </div>

                            <div className="px-3">
                                <div className="text-2xl lg:text-3xl font-black text-white tabular-nums mb-1">1 in 4</div>
                                <div className="text-xs font-medium text-purple-200">Selection Ratio</div>
                                <div className="text-xs text-purple-300/70 mt-0.5">Top in North India</div>
                            </div>

                            <div className="px-3">
                                <div className="text-2xl lg:text-3xl font-black text-[#FFCC00] tabular-nums mb-1">12-Hour</div>
                                <div className="text-xs font-medium text-purple-200">Daily Doubts</div>
                                <div className="text-xs text-purple-300/70 mt-0.5">Continuous Faculty Desks</div>
                            </div>

                            <div className="px-3">
                                <div className="text-2xl lg:text-3xl font-black text-white tabular-nums mb-1">₹108+ Cr</div>
                                <div className="text-xs font-medium text-purple-200">Scholarship Pool</div>
                                <div className="text-xs text-purple-300/70 mt-0.5">P-SAT Talent Exams</div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* 5. BRIEF ABOUT PCP SIKAR */}
                <section className="py-16 lg:py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                            
                            <div className="lg:col-span-6 text-left">
                                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-5">
                                    Brief about PCP Sikar
                                </h2>

                                <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal mb-4">
                                    PCP Sikar is one of the premier coaching institutes in India and is widely recognized as the <strong>Best JEE Coaching in Sikar</strong> for JEE and NEET preparation. The coaching is a flagship unit of <strong>Prince Eduhub</strong>, the leading educational group of India.
                                </p>

                                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                                    Established in 2009, PCP has more than 17 years of experience providing top-tier competitive coaching. In these 17+ years, PCP Sikar has produced thousands of selections in JEE Advanced, including several All India Ranks under 1000.
                                </p>

                                <div className="p-5 bg-purple-50/60 rounded-xl border border-purple-200/70 mb-6 transition-all hover:border-[#280063]">
                                    <h4 className="font-extrabold text-[#280063] text-sm sm:text-base mb-2">100+ Bighas Expansive Infrastructure Across 3 Sikar Campuses &amp; Jaipur:</h4>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-[#280063] shrink-0" />
                                            <span><strong>Prime Campus:</strong> Palwas Road Headquarters</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-[#280063] shrink-0" />
                                            <span><strong>Brainy Campus:</strong> Jaipur-Bikaner Bypass</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-[#280063] shrink-0" />
                                            <span><strong>Piprali Campus:</strong> Elenza Heights, Piprali Road</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4 text-[#280063] shrink-0" />
                                            <span><strong>Jaipur Branch:</strong> Gopalpura Bypass Center</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-bold text-[#280063]">
                                    <span className="flex items-center gap-1.5 bg-purple-50 px-3 py-1.5 rounded-lg border border-purple-100">
                                        <Building2 className="w-4 h-4 text-purple-700" />
                                        <span>100+ Bighas Land</span>
                                    </span>
                                    <span className="flex items-center gap-1.5 bg-purple-50 px-3 py-1.5 rounded-lg border border-purple-100">
                                        <Bed className="w-4 h-4 text-purple-700" />
                                        <span>Separate Boys &amp; Girls Hostels</span>
                                    </span>
                                    <span className="flex items-center gap-1.5 bg-purple-50 px-3 py-1.5 rounded-lg border border-purple-100">
                                        <GraduationCap className="w-4 h-4 text-purple-700" />
                                        <span>Permanent IITian Faculty Pool</span>
                                    </span>
                                </div>
                            </div>

                            <div className="lg:col-span-6">
                                {/* 3-Step Ascending Podium Images (Exact Stepped Bar Chart Style) */}
                                <div className="flex items-end justify-center lg:justify-end gap-3.5 sm:gap-4.5 w-full">
                                    
                                    {/* Step 1 (Left / Shortest - Square-ish Card) */}
                                    <div className="flex-1 h-40 sm:h-48 lg:h-52 rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden shadow-md border border-slate-100 relative group bg-slate-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                        <img 
                                            src="/uploads/pcp/pcp_doubt_counter_mentoring.png" 
                                            alt="12-Hour Daily Faculty Doubt Desks"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                                            <span className="text-xs sm:text-xs font-bold text-white bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-md truncate block text-center">
                                                Doubt Desks
                                            </span>
                                        </div>
                                    </div>

                                    {/* Step 2 (Middle / Medium Height Card) */}
                                    <div className="flex-1 h-60 sm:h-72 lg:h-80 rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden shadow-lg border border-slate-100 relative group bg-slate-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                                        <img 
                                            src="/uploads/pcp/pcp_classroom_smart_board.png" 
                                            alt="Digital Smart AC Classrooms"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                                        <div className="absolute bottom-3 left-3 right-3">
                                            <span className="text-xs sm:text-xs font-bold text-white bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-md truncate block text-center">
                                                Smart Labs
                                            </span>
                                        </div>
                                    </div>

                                    {/* Step 3 (Right / Tallest Card) */}
                                    <div className="flex-1 h-80 sm:h-96 lg:h-[430px] rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden shadow-xl border border-slate-100 relative group bg-slate-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                                        <img 
                                            src="/uploads/pcp/pcp_sikar_campus_square.png" 
                                            alt="100+ Acre Palwas Mega Campus"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                                        <div className="absolute bottom-3.5 left-3.5 right-3.5">
                                            <span className="text-xs sm:text-xs font-bold text-white bg-black/50 backdrop-blur-xs px-2 py-0.5 rounded-md truncate block text-center">
                                                100+ Acre Campus
                                            </span>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* 6. WHY CHOOSING THE BEST JEE COACHING IS IMPORTANT + 2-1-2 BENTO + 2 PILLARS */}
                <section className="relative py-16 lg:py-24 bg-gradient-to-b from-[#280063] via-[#280063] to-[#140229] text-white overflow-hidden">
                    {/* Ambient Royal Purple Glow */}
                    <div
                        className="pointer-events-none absolute inset-0 opacity-60"
                        style={{
                            background:
                                'radial-gradient(ellipse 65% 55% at 50% 25%, rgba(124, 58, 237, 0.24) 0%, transparent 72%)',
                        }}
                    />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
                            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight leading-tight m-0 mb-4">
                                Why is Choosing the Best{' '}
                                <span className="text-amber-300">JEE Coaching</span> Important?
                            </h2>
                            <p className="text-sm sm:text-base text-purple-100/80 leading-relaxed m-0">
                                Simply attending a coaching centre won’t guarantee your IIT selection. You need disciplined supervision, permanent resident faculty, and continuous doubt clearance across all 6 critical parameters below:
                            </p>
                        </div>

                        {/* Exact 2-1-2 Bento Grid matching Reference Design */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                            {/* Left Column: 2 Stacked Cards */}
                            <div className="lg:col-span-4 flex flex-col gap-5">
                                <div className="flex-1 rounded-2xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-amber-300/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                                                <Users className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-purple-100">
                                                01 • Essential
                                            </span>
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2.5">
                                            Sustained Faculty Pool
                                        </h3>
                                        <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed m-0">
                                            Faculty shifting mid-session hurts rank consistency. At PCP Sikar, senior JEE faculties hold <strong className="text-white">5–10 years average retention</strong> and 100% permanently reside in Sikar.
                                        </p>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
                                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                        <span>Zero Mid-Session Faculty Dropouts</span>
                                    </div>
                                </div>

                                <div className="flex-1 rounded-2xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-amber-300/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                                                <ShieldCheck className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-purple-100">
                                                02 • Stability
                                            </span>
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2.5">
                                            Sustained Coaching Legacy
                                        </h3>
                                        <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed m-0">
                                            You cannot afford to experiment with unverified new centres. PCP Sikar carries <strong className="text-white">17+ years of unbroken institutional stability</strong> under Prince Eduhub.
                                        </p>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
                                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                        <span>Tested Since 2009 with AIR 225 Benchmarks</span>
                                    </div>
                                </div>
                            </div>

                            {/* Center Column: Tall Vertical Studio Graphic */}
                            <div className="lg:col-span-4">
                                <div className="relative h-[380px] sm:h-[440px] lg:h-full min-h-[460px] rounded-3xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)] bg-[#280063]">
                                    <img
                                        src="/uploads/pcp/jee_why_choose_center.jpg"
                                        alt="Focused IIT-JEE Aspirant & Rank Trajectory at PCP Sikar"
                                        className="w-full h-full object-cover object-center"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#140229]/85 via-transparent to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[#280063]/80 backdrop-blur-md border border-white/15">
                                        <div>
                                            <div className="text-xs font-black text-white">PCP Sikar • JEE Wing</div>
                                            <div className="text-xs text-purple-200/85">Resident IITian Mentorship</div>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black">
                                            1:4 Ratio
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: 2 Stacked Cards */}
                            <div className="lg:col-span-4 flex flex-col gap-5">
                                <div className="flex-1 rounded-2xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-amber-300/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                                                <BarChart3 className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-purple-100">
                                                03 • Growth
                                            </span>
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2.5">
                                            Consistently Increasing Graph
                                        </h3>
                                        <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed m-0">
                                            Verify multi-year growth rather than one-year outliers. PCP’s IIT selections grew steadily from <strong className="text-white">224 (2023) → 300 (2024) → 350+ (2025)</strong>.
                                        </p>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
                                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                        <span>Steadily Rising IIT Selections Every Year</span>
                                    </div>
                                </div>

                                <div className="flex-1 rounded-2xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-amber-300/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                                                <Target className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-purple-100">
                                                04 • Efficiency
                                            </span>
                                        </div>
                                        <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2.5">
                                            High Selection Ratio (1 in 4)
                                        </h3>
                                        <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed m-0">
                                            Bulk admissions with a handful of selections is misleading. PCP Sikar delivers an unprecedented <strong className="text-white">1:3 to 1:4 selection ratio</strong> in JEE Advanced.
                                        </p>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
                                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                        <span>Every 4th Student Reaches Top Premier Colleges</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Complementary Bottom 2-Card Row for Parameters 05 & 06 */}
                        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-amber-300/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                                            <Atom className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-purple-100">
                                            05 • Specialization
                                        </span>
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                                        Independent JEE Faculty Wing
                                    </h3>
                                    <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed m-0">
                                        JEE Advanced demands vastly different analytical rigor than medical NEET. PCP maintains <strong className="text-white">100% separate faculty pools</strong> dedicated purely to JEE Advanced proofs and multi-concept problems.
                                    </p>
                                </div>
                                <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
                                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    <span>IITian &amp; NITian Focused Pedagogy</span>
                                </div>
                            </div>

                            <div className="rounded-2xl bg-white/[0.06] hover:bg-white/[0.09] border border-white/10 hover:border-amber-300/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between">
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300">
                                            <Building2 className="w-5 h-5" />
                                        </div>
                                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 text-purple-100">
                                            06 • Environment
                                        </span>
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
                                        Integrated Campus &amp; Hostels
                                    </h3>
                                    <p className="text-xs sm:text-sm text-purple-100/75 leading-relaxed m-0">
                                        Avoid the daily hassle and distractions of travelling across town. PCP Sikar features a <strong className="text-white">100+ bighas integrated campus</strong> where classrooms, hostels, mess, and CBT labs coexist seamlessly.
                                    </p>
                                </div>
                                <div className="pt-4 mt-4 border-t border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1.5">
                                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                    <span>Zero Commute Time • Complete Safety</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. WHY EVERYONE CONSIDERS PCP SIKAR THE BEST JEE COACHING */}
                <section className="py-16 lg:py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-4">
                                Reasons Why Everyone Considers PCP Sikar the Best JEE Coaching in Sikar
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                When it's about JEE Main and Advanced preparation in Sikar, one name stands out as the top priority. The reason for this credibility is not advertising; we have earned it through the increasing number of selections in IITs, NITs, and IIITs year after year.
                            </p>
                        </div>

                        {/* Bento Grid Features */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            
                            {/* Card 1: Concept-First */}
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-purple-50/30 border border-purple-200/80 shadow-sm hover:shadow-xl transition-all hover:border-[#280063] hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-[#280063] text-white flex items-center justify-center mb-4 shadow-md">
                                    <Atom className="w-6 h-6 text-[#FFCC00]" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-2">Concept-First Teaching</h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                                    In-depth coverage of every topic strictly as per the latest JEE Main &amp; Advanced syllabus. No superficial shortcuts—every formula is derived, visualized, and rigorously proven.
                                </p>
                                <div className="pt-3 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-[#280063]">
                                    <span>Strict Syllabus Mapping</span>
                                    <span>100% Core Mastery</span>
                                </div>
                            </div>

                            {/* Card 2: Multi-Concept Focus */}
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50/50 via-white to-amber-50/20 border border-amber-200/80 shadow-sm hover:shadow-xl transition-all hover:border-amber-400 hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-[#280063] text-white flex items-center justify-center mb-4 shadow-md">
                                    <Compass className="w-6 h-6 text-[#FFCC00]" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-2">Multi-Concept Problem Focus</h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                                    Continuous exposure to questions combining multiple concepts (e.g., Kinematics with Electrostatics, Calculus with Coordinate Geometry) as asked in real JEE Advanced papers.
                                </p>
                                <div className="pt-3 border-t border-amber-100 flex items-center justify-between text-xs font-bold text-amber-900">
                                    <span>Irodov &amp; Pathfinder Level</span>
                                    <span>Daily DPP Practice</span>
                                </div>
                            </div>

                            {/* Card 3: 12-Hour Doubt Desks */}
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-purple-50/30 border border-purple-200/80 shadow-sm hover:shadow-xl transition-all hover:border-[#280063] hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-[#280063] text-white flex items-center justify-center mb-4 shadow-md">
                                    <Clock className="w-6 h-6 text-[#FFCC00]" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-2">12-Hour Continuous Faculty Desks</h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                                    From 8:00 AM in the morning to 8:00 PM at night, dedicated permanent faculties sit at subject counters to resolve student doubts 1-on-1 without any appointment barriers.
                                </p>
                                <div className="pt-3 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-[#280063]">
                                    <span>Non-Stop Assistance</span>
                                    <span>Permanent Resident Mentors</span>
                                </div>
                            </div>

                            {/* Card 4: CBT Lab Testing */}
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50/60 via-white to-purple-50/20 border border-purple-200/80 shadow-sm hover:shadow-xl transition-all hover:border-[#280063] hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-[#280063] text-white flex items-center justify-center mb-4 shadow-md">
                                    <Laptop className="w-6 h-6 text-[#FFCC00]" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-2">JEE-Pattern CBT Testing Lab</h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                                    500+ state-of-the-art computer systems simulate the exact NTA exam screen, question navigation palette, and timer conditions so students conquer exam-day anxiety.
                                </p>
                                <div className="pt-3 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-[#280063]">
                                    <span>500+ Computer Terminals</span>
                                    <span>Weekly All-India Ranking</span>
                                </div>
                            </div>

                            {/* Card 5: Zero-Tolerance Discipline */}
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-purple-50/30 border border-purple-200/80 shadow-sm hover:shadow-xl transition-all hover:border-[#280063] hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-[#280063] text-white flex items-center justify-center mb-4 shadow-md">
                                    <ShieldCheck className="w-6 h-6 text-[#FFCC00]" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-2">Zero-Tolerance Mobile Policy</h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                                    Smartphones are strictly banned in academic zones and hostels. Students are protected from social media distractions and immerse themselves fully in competitive preparation.
                                </p>
                                <div className="pt-3 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-[#280063]">
                                    <span>100% Distraction-Free</span>
                                    <span>Monitored Calling Slots</span>
                                </div>
                            </div>

                            {/* Card 6: Error Logbook Tracking */}
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50/50 via-white to-emerald-50/20 border border-emerald-200/80 shadow-sm hover:shadow-xl transition-all hover:border-emerald-400 hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-[#280063] text-white flex items-center justify-center mb-4 shadow-md">
                                    <BarChart3 className="w-6 h-6 text-[#FFCC00]" />
                                </div>
                                <h3 className="text-lg font-black text-slate-900 mb-2">Personal Error Logbook Analysis</h3>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                                    Every test is followed by mandatory error categorization (silly mistakes, conceptual gap, time management). Mentors review error diaries to systematically prevent repeated marks losses.
                                </p>
                                <div className="pt-3 border-t border-emerald-100 flex items-center justify-between text-xs font-bold text-emerald-900">
                                    <span>Micro-Level Diagnostics</span>
                                    <span>Individual Weak-Area Remediation</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </section>

                {/* 8. RESULTS TRACK RECORD (JEE MAIN & ADVANCED) */}
                <section className="py-16 lg:py-20 bg-[#1e053a] text-white relative overflow-hidden" id="results-track">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mb-4">
                                Have a Look at PCP Sikar’s JEE Main &amp; Advanced Result
                            </h2>
                            <p className="text-sm sm:text-base text-purple-200/90 leading-relaxed">
                                Looking at PCP Sikar's JEE Advanced results over the past few years, we see a consistently increasing trend. In JEE Advanced 2023, there were 224 selections, which grew to over 300 in 2024, and reached over 350 in 2025—testament to the unmatched JEE pedagogy of PCP Sikar.
                            </p>
                        </div>

                        {/* Two-Column Results Display */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            
                            {/* Left: Poster Card */}
                            <div className="lg:col-span-6">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-500/30 group">
                                    <img 
                                        src="/uploads/pcp/JeeSlide-2026.jpg" 
                                        alt="PCP Sikar JEE Toppers Banner" 
                                        className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                    <div className="p-4 bg-[#280063] text-center border-t border-purple-700/50">
                                        <p className="text-xs text-purple-300 font-bold uppercase">Sikar Coaching Topper AIR 225</p>
                                        <p className="text-sm font-extrabold text-[#FFCC00]">Vivek Gupta • Super-50 Classroom Program</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Year-Wise Selection Progression */}
                            <div className="lg:col-span-6 bg-[#280063]/95 p-6 sm:p-8 rounded-2xl border border-purple-500/40 shadow-xl">
                                
                                <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-700/50">
                                    <div>
                                        <h3 className="text-xl font-black text-white">Total Selections in JEE Advanced</h3>
                                        <p className="text-xs text-purple-300">Consistent Selection Growth Year After Year</p>
                                    </div>
                                    <span className="px-3 py-1 rounded-full bg-[#FFCC00] text-[#280063] text-xs font-black shadow-md">
                                        North India #1
                                    </span>
                                </div>

                                {/* Graph Bars */}
                                <div className="space-y-6">
                                    
                                    {/* 2023 */}
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm font-bold mb-1.5">
                                            <span className="text-purple-200">JEE Advanced 2023</span>
                                            <span className="text-[#FFCC00] font-black">224 Selections</span>
                                        </div>
                                        <div className="w-full bg-purple-950 rounded-full h-4 overflow-hidden border border-purple-700/40">
                                            <div className="bg-purple-400 h-full rounded-full transition-all duration-1000" style={{ width: '56%' }} />
                                        </div>
                                    </div>

                                    {/* 2024 */}
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm font-bold mb-1.5">
                                            <span className="text-purple-200">JEE Advanced 2024</span>
                                            <span className="text-[#FFCC00] font-black">300+ Selections</span>
                                        </div>
                                        <div className="w-full bg-purple-950 rounded-full h-4 overflow-hidden border border-purple-700/40">
                                            <div className="bg-gradient-to-r from-purple-400 to-[#FFCC00] h-full rounded-full transition-all duration-1000" style={{ width: '75%' }} />
                                        </div>
                                    </div>

                                    {/* 2025 */}
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm font-bold mb-1.5">
                                            <span className="text-purple-200 font-bold flex items-center gap-1.5">
                                                <span>JEE Advanced 2025</span>
                                                <span className="px-1.5 py-0.5 bg-emerald-500 text-white rounded text-xs font-semibold">Verified</span>
                                            </span>
                                            <span className="text-[#FFCC00] font-black text-base tabular-nums">350+ Selections</span>
                                        </div>
                                        <div className="w-full bg-purple-950 rounded-full h-3.5 overflow-hidden border border-purple-800">
                                            <div className="bg-[#FFCC00] h-full rounded-full transition-all duration-700" style={{ width: '88%' }} />
                                        </div>
                                    </div>

                                    {/* 2026 Target */}
                                    <div>
                                        <div className="flex justify-between text-xs sm:text-sm font-bold mb-1.5">
                                            <span className="text-purple-300">Session 2026 Target</span>
                                            <span className="text-purple-100 font-bold tabular-nums">500+ Selections</span>
                                        </div>
                                        <div className="w-full bg-purple-950 rounded-full h-3.5 overflow-hidden border border-purple-800">
                                            <div className="bg-purple-300 h-full rounded-full transition-all duration-700" style={{ width: '100%' }} />
                                        </div>
                                    </div>

                                </div>

                                <div className="mt-8 p-4 bg-purple-950/70 rounded-xl border border-purple-800/60 flex flex-wrap items-center justify-between gap-4">
                                    <div>
                                        <div className="text-xs text-purple-300 font-medium">1:4 Selection Ratio</div>
                                        <div className="text-sm font-bold text-white">1 Out of Every 4 Students Qualified</div>
                                    </div>
                                    <button 
                                        onClick={() => setIsApplyModalOpen(true)}
                                        className="px-5 py-2.5 rounded-lg bg-[#FFCC00] hover:bg-amber-400 text-[#280063] font-bold text-xs transition-colors shadow-sm cursor-pointer"
                                    >
                                        Enroll for 2026-27
                                    </button>
                                </div>

                            </div>

                        </div>

                    </div>
                </section>

                {/* 8A. FIVE MILESTONES, START TO FINISH */}
                <QuorumStickySection
                    id="five-milestones"
                    eyebrow="IIT-JEE • Verified Classroom Trajectory"
                    heading="Five milestones, start to finish."
                    subtitle="Each milestone reflects an entire academic year delivered from foundation lecture to IIT & NIT rank conversion—audited exclusively from regular Sikar classrooms."
                    ctaLabel="Explore JEE Advanced Results"
                    ctaHref="/results/jee-advanced"
                    bgClass="bg-slate-50"
                    items={[
                        {
                            category: 'JEE ADVANCED • SIKAR TOPPER',
                            indexLabel: '01 / 2025',
                            title: 'AIR 225 (IIT Bombay) & 1:4 IIT Selection Ratio',
                            summary: 'Vivek Gupta led Sikar coaching from Super-50 classrooms alongside four ranks under AIR 800 and 350+ annual IIT qualifiers.',
                            metric: 'AIR 225',
                            metricLabel: 'Sikar Coaching Topper — Vivek Gupta (IIT Bombay)',
                            linkLabel: 'Explore JEE Advanced Results',
                            linkHref: '/results/jee-advanced',
                            image: '/uploads/pcp/JeeAdv-2026.webp',
                            imageAlt: 'PCP Sikar JEE Advanced Toppers',
                            isPoster: true,
                        },
                        {
                            category: 'JEE MAIN • SESSION-1 TOPPER',
                            indexLabel: '02 / 2026',
                            title: '99.9768 %tile — Navdeep Mann & 6 of Sikar’s Top 11',
                            summary: 'Class XII integrated scholars topped Sikar district tables with 75+ students above 99 percentile and 500+ engineering selections.',
                            metric: '99.9768%',
                            metricLabel: 'peak NTA JEE Main percentile alongside Boards',
                            linkLabel: 'Explore JEE Main Results',
                            linkHref: '/results/jee-main',
                            image: '/uploads/pcp/JeeMain2026.webp',
                            imageAlt: 'PCP Sikar JEE Main 2026 Result',
                            isPoster: true,
                        },
                        {
                            category: 'NTA CBT INFRASTRUCTURE',
                            indexLabel: '03 / LABS',
                            title: '500+ Computer-Based Testing Systems for Exam Temperament',
                            summary: 'Early syllabus completion opens four dedicated months of simulated NTA-interface mock exams in Sikar.',
                            metric: '500+',
                            metricLabel: 'dedicated NTA-pattern CBT terminals',
                            linkLabel: 'Explore IIT-JEE Programs',
                            linkHref: '/courses/iit-jee',
                            image: '/uploads/pcp/pcp_classroom_smart_board.png',
                            imageAlt: 'PCP Sikar Smart Classroom & CBT Labs',
                            isPoster: false,
                        },
                        {
                            category: 'DAILY DOUBT & MENTORSHIP',
                            indexLabel: '04 / SUPPORT',
                            title: '12-Hour Permanent IITian Faculty Doubt Counters Every Day',
                            summary: 'Every Sunday test mistake is logged into Personal Error Diaries and resolved 1-on-1 from 8:00 AM to 8:00 PM.',
                            metric: '12 hrs',
                            metricLabel: 'daily continuous resident IITian doubt support',
                            linkLabel: 'Book Campus Counseling',
                            linkHref: '/contact',
                            image: '/uploads/pcp/pcp_doubt_counter_mentoring.png',
                            imageAlt: 'PCP Sikar Faculty Doubt Resolution',
                            isPoster: false,
                        },
                        {
                            category: 'RESIDENTIAL CONSISTENCY',
                            indexLabel: '05 / CONVERSION',
                            title: '740+ Combined IIT & NIT Seats Across 2024–2026 Cycles',
                            summary: 'Zero mid-session faculty shuffles ensure consistent mentorship from Day 1 through JEE Advanced rank conversion.',
                            metric: '740+',
                            metricLabel: 'combined IIT & NIT seats converted',
                            linkLabel: 'Compare Multi-Year Chart',
                            linkHref: '#performance-chart',
                            image: '/uploads/pcp/JeeSlide-2026.jpg',
                            imageAlt: 'PCP Sikar IIT & NIT Conversion',
                            isPoster: true,
                        },
                    ]}
                />

                {/* 8B. MULTI-YEAR TRAJECTORY • PERFORMANCE OVER THE YEARS (2023 – 2026) */}
                <PerformanceComparisonChart examType="jee-advanced" />

                {/* 9. PROGRAMS FOR EVERY STAGE (Exact Style from Uploaded Reference) */}
                <section className="py-16 lg:py-24 bg-[#f8fafc]" id="courses">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        {/* Centered Heading */}
                        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                                Programs for every stage
                            </h2>
                        </div>

                        {/* 3 Program Cards matching screenshot */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
                            
                            {/* Card 1: Class 11th & 12th | Most Popular */}
                            <div 
                                onClick={() => setActiveProgramIndex(0)}
                                className={`bg-white rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                                    activeProgramIndex === 0 
                                        ? 'border-2 border-[#280063] shadow-md -translate-y-1' 
                                        : 'border border-slate-200/90 shadow-sm hover:border-[#280063]/40 hover:shadow-md'
                                }`}
                            >
                                <div>
                                    <p className="text-xs sm:text-sm font-semibold text-[#280063] mb-2">
                                        Class 11th &amp; 12th | Most Popular
                                    </p>
                                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                                        JEE (Main + Advanced) Foundation
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mb-8">
                                        Integrated program for JEE (Main + Adv) and school with NCERT-first pacing.
                                    </p>
                                </div>

                                <div>
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveProgramIndex(0);
                                            setFormData({...formData, course: 'JEE Class 11th / 12th Foundation'});
                                            setIsApplyModalOpen(true);
                                        }}
                                        className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                                            activeProgramIndex === 0
                                                ? 'bg-[#280063] text-white hover:bg-[#280063] shadow-sm'
                                                : 'bg-slate-100 hover:bg-slate-200 text-[#280063] border border-slate-200/80'
                                        }`}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>

                            {/* Card 2: Target Batch */}
                            <div 
                                onClick={() => setActiveProgramIndex(1)}
                                className={`bg-white rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                                    activeProgramIndex === 1 
                                        ? 'border-2 border-[#280063] shadow-md -translate-y-1' 
                                        : 'border border-slate-200/90 shadow-sm hover:border-[#280063]/40 hover:shadow-md'
                                }`}
                            >
                                <div>
                                    <p className="text-xs sm:text-sm font-semibold text-[#280063] mb-2">
                                        Target Batch
                                    </p>
                                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                                        Dropper / Repeater
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mb-8">
                                        Intensive program for rank improvement with separate pacing.
                                    </p>
                                </div>

                                <div>
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveProgramIndex(1);
                                            setFormData({...formData, course: 'JEE Dropper / Target Batch'});
                                            setIsApplyModalOpen(true);
                                        }}
                                        className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                                            activeProgramIndex === 1
                                                ? 'bg-[#280063] text-white hover:bg-[#280063] shadow-sm'
                                                : 'bg-slate-100 hover:bg-slate-200 text-[#280063] border border-slate-200/80'
                                        }`}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>

                            {/* Card 3: Class 7th to 10th */}
                            <div 
                                onClick={() => setActiveProgramIndex(2)}
                                className={`bg-white rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                                    activeProgramIndex === 2 
                                        ? 'border-2 border-[#280063] shadow-md -translate-y-1' 
                                        : 'border border-slate-200/90 shadow-sm hover:border-[#280063]/40 hover:shadow-md'
                                }`}
                            >
                                <div>
                                    <p className="text-xs sm:text-sm font-semibold text-[#280063] mb-2">
                                        Class 7th to 10th
                                    </p>
                                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                                        Pre-Foundation
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal mb-8">
                                        Early start for competitive skills.
                                    </p>
                                </div>

                                <div>
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveProgramIndex(2);
                                            setFormData({...formData, course: 'JEE Pre-Foundation (7th-10th)'});
                                            setIsApplyModalOpen(true);
                                        }}
                                        className={`px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                                            activeProgramIndex === 2
                                                ? 'bg-[#280063] text-white hover:bg-[#280063] shadow-sm'
                                                : 'bg-slate-100 hover:bg-slate-200 text-[#280063] border border-slate-200/80'
                                        }`}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>

                        </div>

                    </div>
                </section>

                {/* 10. TRANSPARENT COMPARISON: PCP SIKAR VS OTHER JEE COACHING */}
                <section className="py-16 lg:py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-4">
                                A Short Comparison of PCP Sikar and Other JEE Coaching
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                See why PCP Sikar stands out as the superior choice for your JEE preparation journey compared to other institutes in Rajasthan.
                            </p>
                        </div>

                        {/* Comparison Table */}
                        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xl">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr>
                                        <th className="py-4 px-6 bg-slate-100 text-slate-700 font-extrabold text-xs sm:text-sm uppercase tracking-wider w-1/4">
                                            Evaluation Parameter
                                        </th>
                                        <th className="py-4 px-6 bg-[#280063] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider w-5/12 border-x border-[#280063]">
                                            <div className="flex items-center justify-between">
                                                <span>PCP Sikar (The Proven Benchmark)</span>
                                                <span className="text-[#FFCC00] font-semibold text-xs flex items-center gap-1">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FFCC00]" /> Verified
                                                </span>
                                            </div>
                                        </th>
                                        <th className="py-4 px-6 bg-slate-50 text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-wider w-4/12">
                                            Other JEE Coaching in Sikar
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                                    {comparisonPoints.map((item, idx) => (
                                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                                            <td className="py-4 px-6 font-bold text-slate-900">
                                                {item.param}
                                            </td>
                                            <td className="py-4 px-6 bg-purple-50/40 text-[#280063] font-medium border-x border-purple-100">
                                                <div className="flex items-start gap-2">
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                    <span>{item.pcp}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-6 text-slate-500">
                                                <div className="flex items-start gap-2">
                                                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                                                    <span>{item.other}</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </section>

                {/* 11. JEE FEE STRUCTURE 2026-27 & INTERACTIVE SCHOLARSHIP CALCULATOR */}
                <section className="py-16 lg:py-20 bg-slate-50 border-t border-slate-200" id="fee-structure">
                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-3">
                                JEE Fee Structure 2026-27
                            </h2>
                            <p className="text-sm text-slate-600">
                                Transparent academic fee structure for One-Year Comprehensive Classroom Program. No hidden charges.
                            </p>
                        </div>

                        {/* Interactive Scholarship Calculator Box */}
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-8 mb-10 relative overflow-hidden" id="scholarship-calculator">
                            <div className="absolute top-0 right-0 bg-[#FFCC00] text-[#280063] px-4 py-1 rounded-bl-xl font-bold text-xs flex items-center gap-1.5">
                                <Calculator className="w-3.5 h-3.5" />
                                <span>P-SAT &amp; Merit Calculator</span>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                                
                                <div className="lg:col-span-7">
                                    <div className="inline-flex items-center gap-2 text-xs font-bold text-[#280063] mb-2">
                                        <Award className="w-4 h-4 text-[#FFCC00]" />
                                        <span>Check Your Merit Scholarship Concession</span>
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">
                                        What was your 10th / 12th Board Score or Expected P-SAT %?
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-600 mb-6">
                                        Drag the slider to see your immediate fee concession from our ₹108+ Crore scholarship pool.
                                    </p>

                                    {/* Slider */}
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-semibold text-slate-500">Board / P-SAT Percentage</span>
                                            <span className="text-2xl font-black text-[#280063] bg-purple-50 border border-purple-200 px-3 py-1 rounded-lg tabular-nums">
                                                {boardScore}%
                                            </span>
                                        </div>

                                        <input 
                                            type="range" 
                                            min="60" 
                                            max="99" 
                                            value={boardScore}
                                            onChange={(e) => setBoardScore(Number(e.target.value))}
                                            className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#280063]"
                                        />

                                        <div className="flex justify-between text-xs text-slate-400 font-medium">
                                            <span>60% (Pass)</span>
                                            <span>80% (Silver)</span>
                                            <span>90% (Platinum)</span>
                                            <span>95%+ (Diamond)</span>
                                        </div>
                                    </div>

                                    {/* Tier Details Pill */}
                                    <div className="mt-6 p-4 rounded-xl bg-purple-50/70 border border-purple-200 flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-[#280063] text-[#FFCC00] flex items-center justify-center font-bold text-xs">
                                                <Award className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-extrabold text-[#280063]">{currentScholarship.label}</div>
                                                <div className="text-xs text-slate-500">Qualified for Direct Fee Waiver</div>
                                            </div>
                                        </div>
                                        <span className="text-base font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 tabular-nums">
                                            {currentScholarship.pct}% OFF
                                        </span>
                                    </div>
                                </div>

                                {/* Calculation Results Panel */}
                                <div className="lg:col-span-5 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white p-6 sm:p-8 rounded-2xl shadow-md border border-purple-900/40 text-center">
                                    <span className="text-xs text-purple-200 uppercase tracking-wider font-semibold">Estimated Scholarship Breakdown</span>
                                    
                                    <div className="mt-4 mb-2">
                                        <span className="text-xs text-purple-200">Net Tuition Fee Payable</span>
                                        <div className="text-3xl sm:text-4xl font-black text-[#FFCC00] tracking-tight tabular-nums">
                                            ₹{netPayableFee.toLocaleString('en-IN')}
                                        </div>
                                        <div className="text-xs text-purple-200/80 mt-1 line-through tabular-nums">
                                            Standard Fee: ₹{baseFee.toLocaleString('en-IN')}
                                        </div>
                                    </div>

                                    <div className="py-2 px-3 rounded-lg bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 font-semibold text-xs mb-5">
                                        You Save ₹{currentScholarship.amount.toLocaleString('en-IN')} under this tier!
                                    </div>

                                    <button 
                                        onClick={() => setIsApplyModalOpen(true)}
                                        className="w-full py-3.5 rounded-xl bg-[#FFCC00] hover:bg-amber-400 text-[#280063] font-bold text-xs shadow-md transition-colors cursor-pointer"
                                    >
                                        Lock This Scholarship Seat →
                                    </button>
                                </div>

                            </div>
                        </div>

                        {/* Fee Card */}
                        <div className="bg-white rounded-2xl shadow-xl border-2 border-[#280063]/20 overflow-hidden text-left mb-8">
                            
                            {/* Card Header */}
                            <div className="bg-[#280063] text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
                                <div>
                                    <div className="text-xs uppercase font-bold text-[#FFCC00] tracking-wider mb-1">
                                        Classroom Academic Program
                                    </div>
                                    <h3 className="text-xl sm:text-2xl font-black text-white">One Year Classroom Program (Target / Foundation)</h3>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-purple-200 font-bold uppercase">Grand Total</div>
                                    <div className="text-3xl sm:text-4xl font-black text-[#FFCC00]">₹1,50,000</div>
                                </div>
                            </div>

                            {/* Installments Breakdown */}
                            <div className="p-6 sm:p-8">
                                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4">Installment Schedule:</h4>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                                    <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200/80 text-center">
                                        <div className="text-xs text-slate-600 font-semibold mb-1">1st Installment</div>
                                        <div className="text-2xl font-black text-[#280063] mb-1">₹60,000</div>
                                        <div className="text-xs font-bold text-purple-700">At Admission</div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200/80 text-center">
                                        <div className="text-xs text-slate-600 font-semibold mb-1">2nd Installment</div>
                                        <div className="text-2xl font-black text-[#280063] mb-1">₹60,000</div>
                                        <div className="text-xs font-bold text-purple-700">September 1st Week</div>
                                    </div>

                                    <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200/80 text-center">
                                        <div className="text-xs text-slate-600 font-semibold mb-1">Remaining Installment</div>
                                        <div className="text-2xl font-black text-[#280063] mb-1">₹30,000</div>
                                        <div className="text-xs font-bold text-purple-700">Tuition Adjustment</div>
                                    </div>
                                </div>

                                {/* Important Fee Notes */}
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2">
                                    <div className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                                        <AlertCircle className="w-4 h-4 text-amber-600" />
                                        <span>Important Notes Regarding Academic Fee:</span>
                                    </div>
                                    <p>• A ₹5,000 registration fee will be charged on every fresh admission.</p>
                                    <p>• The CBSE registration fee applies for mid-session admission to Class XI or XII.</p>
                                    <p>• A ₹10,000 processing fee is applicable on direct CBSE board admission from outside schools.</p>
                                    <p>• ₹1,000 extra will be charged in board change cases (e.g. State Board to CBSE).</p>
                                    <p className="text-emerald-700 font-bold">• Up to 100% concession on tuition and hostel fees available through P-SAT (Prince Scholarship cum Admission Test).</p>
                                </div>

                            </div>

                            {/* Card CTA */}
                            <div className="bg-slate-100 p-4 sm:p-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                                <div className="text-xs text-slate-600 font-medium">
                                    Need personalized installment planning or hostel fee calculation?
                                </div>
                                <button 
                                    onClick={() => setIsApplyModalOpen(true)}
                                    className="px-6 py-2.5 rounded-lg bg-[#280063] hover:bg-[#280063] text-white font-extrabold text-xs shadow transition-all cursor-pointer"
                                >
                                    Check Scholarship Eligibility →
                                </button>
                            </div>

                        </div>

                    </div>
                </section>

                {/* 12. INFRASTRUCTURE & FACILITIES (INTERACTIVE SPOTLIGHT & GALLERY) */}
                <section className="py-16 lg:py-20 bg-white" id="infra-spotlight">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        <div className="text-center max-w-3xl mx-auto mb-12">
                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-4">
                                Infrastructure &amp; Facilities Spotlight
                            </h2>
                            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                                Experience a 100+ bighas campus purposefully designed for extreme focus, comfort, and top competitive results. Click any amenity to inspect details.
                            </p>
                        </div>

                        {/* Interactive Feature Viewer */}
                        <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-purple-900/30 mb-8">
                            <div className="grid grid-cols-1 lg:grid-cols-12">
                                
                                {/* Large Active Photo */}
                                <div className="lg:col-span-8 relative h-[300px] sm:h-[420px] bg-slate-950 overflow-hidden">
                                    <img 
                                        src={infraItems[activeInfraIndex].img} 
                                        alt={infraItems[activeInfraIndex].title} 
                                        className="w-full h-full object-cover transition-all duration-700"
                                    />
                                    <div className="absolute top-4 left-4 bg-[#280063]/90 backdrop-blur-md text-[#FFCC00] text-xs font-black uppercase px-3 py-1 rounded-lg">
                                        {infraItems[activeInfraIndex].tag}
                                    </div>
                                    <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 rounded-xl text-white">
                                        <div className="text-xs font-bold text-[#FFCC00] uppercase mb-0.5">
                                            {infraItems[activeInfraIndex].feature}
                                        </div>
                                        <h3 className="text-lg sm:text-2xl font-black">
                                            {infraItems[activeInfraIndex].title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Sidebar with Description & Quick List */}
                                <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-[#1e053a] text-white">
                                    <div>
                                        <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">Campus Highlight</span>
                                        <h4 className="text-xl font-black text-[#FFCC00] mt-1 mb-4">
                                            {infraItems[activeInfraIndex].title}
                                        </h4>
                                        <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed mb-6">
                                            {infraItems[activeInfraIndex].desc}
                                        </p>

                                        <div className="space-y-2">
                                            <div className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2">Switch Facility:</div>
                                            <div className="grid grid-cols-2 gap-2">
                                                {infraItems.map((item, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={() => setActiveInfraIndex(idx)}
                                                        className={`text-left p-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                                            activeInfraIndex === idx 
                                                                ? 'bg-[#FFCC00] text-[#280063] shadow-md' 
                                                                : 'bg-purple-900/60 text-purple-200 hover:bg-purple-800'
                                                        }`}
                                                    >
                                                        <div className="truncate">{item.title}</div>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-purple-800/80 mt-6 flex items-center justify-between">
                                        <button 
                                            onClick={() => setActiveInfraIndex((activeInfraIndex - 1 + infraItems.length) % infraItems.length)}
                                            className="px-3 py-1.5 rounded-lg bg-purple-900 hover:bg-purple-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                                        >
                                            <ChevronLeft className="w-3.5 h-3.5" />
                                            <span>Prev</span>
                                        </button>
                                        <span className="text-xs text-purple-300 font-bold">
                                            {activeInfraIndex + 1} / {infraItems.length}
                                        </span>
                                        <button 
                                            onClick={() => setActiveInfraIndex((activeInfraIndex + 1) % infraItems.length)}
                                            className="px-3 py-1.5 rounded-lg bg-purple-900 hover:bg-purple-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                                        >
                                            <span>Next</span>
                                            <ChevronRight className="w-3.5 h-3.5" />
                                        </button>
                                    </div>

                                </div>

                            </div>
                        </div>

                    </div>
                </section>

                {/* 12B. STAGGERED CAMPUS LIFE & PROGRAMS SHOWCASE (Primary Theme Background with Pale White Cards & Secondary Hover Reveal) */}
                <section className="relative py-20 lg:py-28 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white overflow-hidden shadow-2xl" id="campus-life">
                    {/* Background Subtle Paper Graphic SVG */}
                    <div className="absolute top-8 left-6 sm:left-14 pointer-events-none text-purple-400">
                        <svg width="40" height="42" viewBox="0 0 37 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g opacity="0.4">
                                <rect y="12.3906" width="23.6182" height="31.0709" rx="1" transform="rotate(-30.4551 0 12.3906)" fill="white"></rect>
                                <rect x="4" y="14.8125" width="18.5361" height="2.62207" rx="1.31104" transform="rotate(-30.4551 4 14.8125)" fill="#FFCC00"></rect>
                                <rect x="7" y="19.8125" width="18.5361" height="2.62207" rx="1.31104" transform="rotate(-30.4551 7 19.8125)" fill="currentColor"></rect>
                            </g>
                        </svg>          
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                            
                            {/* Left Column: Heading with Gradient Text, Subtitle & Curved Pointer Arrow Button */}
                            <div className="lg:col-span-5 text-center lg:text-left">
                                {/* Solid Clean Highlight on PCP Sikar */}
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.2] mb-4">
                                    Navigate Life at{' '}
                                    <span className="text-[#FFCC00] inline-block">
                                        PCP Sikar
                                    </span>
                                </h2>

                                <p className="text-base sm:text-lg text-white leading-relaxed font-normal mb-8">
                                    Spread over 100+ bighas, our purpose-built residential ecosystem combines acoustic digital smart classrooms, 12-hour continuous faculty desks, 500+ CBT computer labs, and nutritious dining under one secure boundary.
                                </p>

                                {/* Curved Arrow SVG & Action Button Box */}
                                <div className="relative pt-2">
                                    {/* Curved Arrow SVG (Points toward the right cards) */}
                                    <div className="hidden lg:block absolute -top-12 left-28 pointer-events-none">
                                        <svg width="299" height="315" viewBox="0 0 299 315" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g opacity="0.85" clipPath="url(#clip0_34_2222_pcp)">
                                                <path d="M242.757 275.771C242.505 275.771 242.253 275.75 242.005 275.707C32.3684 239.98 0.342741 8.13005 0.0437414 5.79468C-0.108609 4.51176 0.22739 3.21754 0.9787 2.19335C1.73001 1.16916 2.8359 0.497795 4.05598 0.32519C5.27606 0.152585 6.5117 0.492693 7.4943 1.27158C8.4769 2.05047 9.12704 3.20518 9.3034 4.48471C9.59772 6.7514 40.7872 231.477 243.5 266.022C244.658 266.22 245.702 266.868 246.426 267.838C247.15 268.808 247.5 270.028 247.406 271.256C247.312 272.484 246.782 273.63 245.921 274.467C245.06 275.303 243.93 275.769 242.757 275.771Z" fill="white"></path>
                                                <path d="M299.002 275.455C271.709 283.305 237.446 297.872 215.562 314.617L235.465 269.602L223.318 221.648C242.099 242.137 273.428 262.728 299.002 275.455Z" fill="#FFCC00"></path>
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_34_2222_pcp">
                                                    <rect width="299" height="314" fill="white" transform="translate(0 0.421875)"></rect>
                                                </clipPath>
                                            </defs>
                                        </svg>  
                                    </div>

                                    <div className="relative z-10 inline-block">
                                        <a 
                                            href="#courses" 
                                            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#FFCC00] hover:bg-amber-400 text-[#280063] font-black text-sm sm:text-base shadow-2xl shadow-purple-950/40 transition-all duration-300 hover:scale-105 group"
                                        >
                                            <span>View All JEE Programs</span>
                                            <ArrowRight className="w-5 h-5 text-[#280063] group-hover:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                </div>

                            </div>

                            {/* Right Column: 2 Staggered Columns of 4 Cards (Pale White at rest, Secondary Color #FFCC00 on hover) */}
                            <div className="lg:col-span-7">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7 items-start">
                                    
                                    {/* Column 1 (Normal Top) */}
                                    <div className="space-y-6 sm:space-y-7">
                                        
                                        {/* Card 1: Smart Classrooms */}
                                        <div className="group bg-white rounded-3xl border border-white/20 shadow-xl overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500">
                                            {/* Top Image Area */}
                                            <div className="relative overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-slate-100">
                                                <img 
                                                    src="/images/infra/3.jpg" 
                                                    alt="Campus Student Life" 
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    loading="lazy"
                                                />
                                                <div className="absolute top-3.5 left-3.5 z-10 bg-[#280063] text-[#FFCC00] text-xs sm:text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-md border border-[#FFCC00]/20">
                                                    INTERACTIVE SMART CLASSES
                                                </div>
                                            </div>

                                            {/* Bottom Info Area: Pale white at rest, Secondary Golden Amber #FFCC00 on hover */}
                                            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 bg-white transition-all duration-400 ease-out group-hover:bg-[#FFCC00]">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-lg sm:text-xl font-bold text-[#280063] leading-snug">
                                                        Campus Student Life
                                                    </h3>
                                                    <p className="text-xs sm:text-sm text-slate-500 group-hover:text-[#280063]/90 font-medium mt-1 leading-normal transition-colors">
                                                        Acoustic climate-controlled learning
                                                    </p>
                                                    {/* Extra Content revealed on hover with Secondary Theme */}
                                                    <div className="max-h-0 group-hover:max-h-24 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-400 ease-out">
                                                        <p className="text-xs text-[#280063] font-bold pt-2.5 border-t border-[#280063]/25 mt-2.5 leading-relaxed">
                                                            Digital smartboards, recorded revision lectures &amp; acoustic individual seating.
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* Circular Action Button */}
                                                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#280063] text-[#FFCC00] group-hover:bg-[#280063] group-hover:text-[#FFCC00] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-all duration-300">
                                                    <svg width="22" height="22" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                        <path d="M18.564 4.70161L4.42188 18.8438" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M18.5654 13.5341C18.5654 13.5341 19.7299 5.85989 18.5654 4.69528C17.4008 3.53067 9.72656 4.69531 9.72656 4.69531" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card 2: 12-Hour Faculty Doubt Desks */}
                                        <div className="group bg-white rounded-3xl border border-white/20 shadow-xl overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500">
                                            <div className="relative overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-slate-100">
                                                <img 
                                                    src="/images/infra/4.jpg" 
                                                    alt="Faculty Doubt Desks" 
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    loading="lazy"
                                                />
                                                <div className="absolute top-3.5 left-3.5 z-10 bg-[#280063] text-[#FFCC00] text-xs sm:text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-md border border-[#FFCC00]/20">
                                                    12-HOUR FACULTY DESKS
                                                </div>
                                            </div>

                                            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 bg-white transition-all duration-400 ease-out group-hover:bg-[#FFCC00]">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-lg sm:text-xl font-bold text-[#280063] leading-snug">
                                                        Faculty Doubt Desks
                                                    </h3>
                                                    <p className="text-xs sm:text-sm text-slate-500 group-hover:text-[#280063]/90 font-medium mt-1 leading-normal transition-colors">
                                                        Permanent resident mentor guidance
                                                    </p>
                                                    <div className="max-h-0 group-hover:max-h-24 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-400 ease-out">
                                                        <p className="text-xs text-[#280063] font-bold pt-2.5 border-t border-[#280063]/25 mt-2.5 leading-relaxed">
                                                            Daily 8:00 AM to 8:00 PM 1-on-1 subject counters without appointments.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#280063] text-[#FFCC00] group-hover:bg-[#280063] group-hover:text-[#FFCC00] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-all duration-300">
                                                    <svg width="22" height="22" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                        <path d="M18.564 4.70161L4.42188 18.8438" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M18.5654 13.5341C18.5654 13.5341 19.7299 5.85989 18.5654 4.69528C17.4008 3.53067 9.72656 4.69531 9.72656 4.69531" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    {/* Column 2 (Staggered Down Offset: sm:pt-12) */}
                                    <div className="space-y-6 sm:space-y-7 sm:pt-12">
                                        
                                        {/* Card 3: Recreations & Wellness */}
                                        <div className="group bg-white rounded-3xl border border-white/20 shadow-xl overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500">
                                            <div className="relative overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-slate-100">
                                                <img 
                                                    src="/images/infra/1.jpg" 
                                                    alt="Recreations & Wellness" 
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    loading="lazy"
                                                />
                                                <div className="absolute top-3.5 left-3.5 z-10 bg-[#280063] text-[#FFCC00] text-xs sm:text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-md border border-[#FFCC00]/20">
                                                    RECREATIONS &amp; WELLNESS
                                                </div>
                                            </div>

                                            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 bg-white transition-all duration-400 ease-out group-hover:bg-[#FFCC00]">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-lg sm:text-xl font-bold text-[#280063] leading-snug">
                                                        Recreations &amp; Wellness
                                                    </h3>
                                                    <p className="text-xs sm:text-sm text-slate-500 group-hover:text-[#280063]/90 font-medium mt-1 leading-normal transition-colors">
                                                        Lush green campus &amp; balanced mess
                                                    </p>
                                                    <div className="max-h-0 group-hover:max-h-24 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-400 ease-out">
                                                        <p className="text-xs text-[#280063] font-bold pt-2.5 border-t border-[#280063]/25 mt-2.5 leading-relaxed">
                                                            Hygienic steam kitchen, sports grounds, yoga &amp; lush green parks.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#280063] text-[#FFCC00] group-hover:bg-[#280063] group-hover:text-[#FFCC00] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-all duration-300">
                                                    <svg width="22" height="22" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                        <path d="M18.564 4.70161L4.42188 18.8438" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M18.5654 13.5341C18.5654 13.5341 19.7299 5.85989 18.5654 4.69528C17.4008 3.53067 9.72656 4.69531 9.72656 4.69531" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card 4: NTA Pattern CBT Lab */}
                                        <div className="group bg-white rounded-3xl border border-white/20 shadow-xl overflow-hidden cursor-pointer hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-500">
                                            <div className="relative overflow-hidden aspect-[16/10] sm:aspect-[4/3] bg-slate-100">
                                                <img 
                                                    src="/images/infra/2.jpg" 
                                                    alt="500+ Terminal CBT Simulator Lab" 
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    loading="lazy"
                                                />
                                                <div className="absolute top-3.5 left-3.5 z-10 bg-[#280063] text-[#FFCC00] text-xs sm:text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-md border border-[#FFCC00]/20">
                                                    500+ NTA CBT LAB
                                                </div>
                                            </div>

                                            <div className="p-5 sm:p-6 flex items-center justify-between gap-4 bg-white transition-all duration-400 ease-out group-hover:bg-[#FFCC00]">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-lg sm:text-xl font-bold text-[#280063] leading-snug">
                                                        500+ NTA CBT Lab
                                                    </h3>
                                                    <p className="text-xs sm:text-sm text-slate-500 group-hover:text-[#280063]/90 font-medium mt-1 leading-normal transition-colors">
                                                        Exact JEE exam software &amp; speed test
                                                    </p>
                                                    <div className="max-h-0 group-hover:max-h-24 opacity-0 group-hover:opacity-100 overflow-hidden transition-all duration-400 ease-out">
                                                        <p className="text-xs text-[#280063] font-bold pt-2.5 border-t border-[#280063]/25 mt-2.5 leading-relaxed">
                                                            Simulated NTA screens with weekly All-India analytics.
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#280063] text-[#FFCC00] group-hover:bg-[#280063] group-hover:text-[#FFCC00] flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-all duration-300">
                                                    <svg width="22" height="22" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                                        <path d="M18.564 4.70161L4.42188 18.8438" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M18.5654 13.5341C18.5654 13.5341 19.7299 5.85989 18.5654 4.69528C17.4008 3.53067 9.72656 4.69531 9.72656 4.69531" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* 13. REAL STORIES & TESTIMONIALS SECTION (Dual Opposite-Scrolling Marquee) */}
                <section className="py-7 lg:py-9 bg-slate-50 border-t border-slate-200 overflow-hidden" id="testimonials">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        
                        {/* Compact Section Header */}
                        <div className="mb-5 text-center lg:text-left max-w-2xl">
                            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                                Parents &amp; JEE Toppers{' '}
                                <span className="text-[#280063] relative inline-block">
                                    Who Trusted PCP
                                    <span className="absolute bottom-0.5 left-0 w-full h-1.5 bg-[#FFCC00]/45 -z-10 rounded-full"></span>
                                </span>
                            </h2>
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-normal">
                                Families and rankers transformed by our disciplined system, resident faculties, and 12-hour doubt desks.
                            </p>
                        </div>
                    </div>

                    {/* Dual Opposite-Scrolling Horizontal Marquee Rows */}
                    <div className="relative space-y-3">
                        <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent z-10" />
                        <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 bg-gradient-to-l from-slate-50 via-slate-50/80 to-transparent z-10" />

                        {testimonialMarqueeRows.map((row) => (
                            <div key={`${row.id}-${activeTestimonialFilter}`} className="jee-marquee-row overflow-hidden py-0.5">
                                <div className={`jee-marquee-track ${row.directionClass} flex gap-3.5 sm:gap-4 items-stretch`}>
                                    {[...row.half, ...row.half].map((item, idx) => (
                                        <div
                                            key={`${row.id}-${item.id}-${idx}`}
                                            aria-hidden={idx >= row.half.length ? true : undefined}
                                            className="w-[300px] sm:w-[355px] shrink-0 bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-[#280063] transition-all duration-300 relative flex flex-col justify-between group"
                                        >
                                            <Quote className="absolute top-3 right-3.5 w-8 h-8 text-[#280063]/5 pointer-events-none group-hover:text-[#280063]/10 transition-colors" />

                                            <div>
                                                <div className="flex items-center justify-between gap-2 mb-1.5">
                                                    <div className="flex items-center gap-0.5 text-amber-400">
                                                        {[...Array(item.stars)].map((_, i) => (
                                                            <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                                                        ))}
                                                    </div>
                                                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-[#280063] border border-purple-200">
                                                        {item.highlight}
                                                    </span>
                                                </div>

                                                <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#280063] transition-colors leading-snug line-clamp-1 mb-1">
                                                    "{item.tagline}"
                                                </h3>

                                                <p className="text-xs text-slate-600 leading-snug font-normal line-clamp-2 mb-2.5">
                                                    {item.content}
                                                </p>
                                            </div>

                                            <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
                                                <div className="flex items-center gap-2 min-w-0">
                                                    {item.avatar ? (
                                                        <img
                                                            src={item.avatar}
                                                            alt={item.name}
                                                            className="w-8 h-8 rounded-full object-cover border-2 border-purple-200 shrink-0"
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <div className="w-8 h-8 rounded-full bg-[#280063] text-[#FFCC00] font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                                                            {item.name.charAt(0)}
                                                        </div>
                                                    )}
                                                    <div className="min-w-0">
                                                        <h4 className="text-xs font-extrabold text-slate-900 leading-tight truncate">
                                                            {item.name}
                                                        </h4>
                                                        <p className="text-xs font-semibold text-[#280063] truncate mt-0.5">
                                                            {item.role}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200" title="Verified Review">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Compact Bottom Trust & Verification Banner */}
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="mt-4 bg-white rounded-2xl px-4 py-2.5 sm:px-6 border border-slate-200 shadow-xs">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                                <div className="px-2 py-0.5">
                                    <div className="text-base sm:text-lg font-black text-[#280063] tabular-nums">4.9 / 5.0</div>
                                    <div className="text-xs text-slate-500 font-medium">Average Parent &amp; Topper Rating</div>
                                </div>
                                <div className="px-2 py-0.5">
                                    <div className="text-base sm:text-lg font-black text-amber-600 tabular-nums">1,350+</div>
                                    <div className="text-xs text-slate-500 font-medium">Verified Alumni Testimonials</div>
                                </div>
                                <div className="px-2 py-0.5">
                                    <div className="text-base sm:text-lg font-black text-[#280063] tabular-nums">1 in 4</div>
                                    <div className="text-xs text-slate-500 font-medium">Selection Ratio in JEE Advanced</div>
                                </div>
                                <div className="px-2 py-0.5">
                                    <div className="text-base sm:text-lg font-black text-amber-600 tabular-nums">100%</div>
                                    <div className="text-xs text-slate-500 font-medium">Permanent Resident Faculties</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 14. FREQUENTLY ASKED QUESTIONS (Home Page Style with 2-Column Split, Category Chips, and Counselor Card) */}
                <div id="faqs" className="border-t border-purple-100">
                    <PcpFaqSection 
                        items={faqs}
                        categories={faqCategories}
                        title={
                            <>
                                Frequently Asked{' '}
                                <span className="text-[#280063] underline decoration-[#280063]/30 decoration-4 underline-offset-4">
                                    Questions
                                </span>
                            </>
                        }
                        subtitle="Everything you need to know about JEE Main & Advanced batches, scholarships, doubt counters, residential AC hostels, and admission 2026-27 at PCP Sikar."
                    />
                </div>

                {/* 15. FINAL CALL TO ACTION BAR */}
                <section className="bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white py-16 px-4 text-center relative overflow-hidden border-t border-purple-900/50">
                    <div className="max-w-4xl mx-auto relative z-10">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight mb-4">
                            Ready to Join Sikar's Leading JEE Advanced Coaching?
                        </h2>
                        <p className="text-sm sm:text-base text-purple-200 leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
                            Admissions are open for Session 2026-27. Secure your seat in our high-selection batches with scholarship benefits up to 100%.
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-4">
                            <button 
                                onClick={() => setIsApplyModalOpen(true)}
                                className="px-8 py-3.5 rounded-xl bg-[#FFCC00] hover:bg-amber-400 text-[#280063] font-bold text-sm shadow-md transition-colors cursor-pointer"
                            >
                                Apply Online for Admission
                            </button>

                            <a 
                                href="tel:+919610892222"
                                className="px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-colors flex items-center gap-2"
                            >
                                <PhoneCall className="w-4 h-4 text-[#FFCC00]" />
                                <span>Call: +91-9610892222</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* 16. Comprehensive Brand Footer */}
                <BlogFooter global_nav={global_nav} />

                {/* 17. MOBILE STICKY FLOATING QUICK ACTION BAR */}
                <div className="fixed bottom-0 inset-x-0 z-40 bg-[#1e053a] border-t border-purple-800/80 p-2.5 sm:hidden shadow-2xl flex items-center justify-around gap-2">
                    <a 
                        href="tel:+919610892222"
                        className="flex-1 py-2.5 px-3 rounded-lg bg-purple-900/90 text-purple-100 font-extrabold text-xs flex items-center justify-center gap-1.5 border border-purple-700/60"
                    >
                        <PhoneCall className="w-4 h-4 text-[#FFCC00]" />
                        <span>Call HOD</span>
                    </a>

                    <a 
                        href="https://wa.me/919610892222?text=Hello%20PCP%20Sikar,%20I%20want%20to%20know%20about%20JEE%20Coaching%20Admission%20and%20Batches"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow"
                    >
                        <MessageCircle className="w-4 h-4 text-emerald-200" />
                        <span>WhatsApp</span>
                    </a>

                    <button 
                        onClick={() => setIsApplyModalOpen(true)}
                        className="flex-1 py-2.5 px-3 rounded-lg bg-[#FFCC00] text-[#280063] font-black text-xs flex items-center justify-center gap-1 shadow-md cursor-pointer"
                    >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                </div>

                {/* 18. QUICK INQUIRY MODAL */}
                {isApplyModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs animate-fade-in">
                        <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#280063]/20 relative overflow-hidden">
                            
                            <button 
                                onClick={() => setIsApplyModalOpen(false)}
                                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="mb-5">
                                <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-[#280063] text-xs font-black uppercase">
                                    Admissions 2026-27 Desk
                                </span>
                                <h3 className="text-xl font-black text-slate-900 mt-1">
                                    Apply for PCP Sikar JEE Coaching
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Enter your details below to lock your batch seat and scholarship discount.
                                </p>
                            </div>

                            {submitSuccess ? (
                                <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
                                    <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                                    <h4 className="text-base font-bold text-emerald-900 mb-1">Application Received!</h4>
                                    <p className="text-xs text-emerald-700 mb-4">
                                        Our JEE counseling desk will reach out to you within 30 minutes.
                                    </p>
                                    <button 
                                        onClick={() => {
                                            setSubmitSuccess(false);
                                            setIsApplyModalOpen(false);
                                        }}
                                        className="px-4 py-2 rounded-lg bg-[#280063] text-white text-xs font-bold"
                                    >
                                        Close Window
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleFormSubmit} className="space-y-3.5">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1">Student Full Name *</label>
                                        <input 
                                            type="text" 
                                            required
                                            value={formData.student_name}
                                            onChange={e => setFormData({...formData, student_name: e.target.value})}
                                            placeholder="Enter student name"
                                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:border-[#280063] outline-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1">Mobile / WhatsApp Number *</label>
                                        <input 
                                            type="tel" 
                                            required
                                            value={formData.phone}
                                            onChange={e => setFormData({...formData, phone: e.target.value})}
                                            placeholder="10-digit mobile number"
                                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:border-[#280063] outline-none"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 mb-1">Target Program</label>
                                            <select 
                                                value={formData.course}
                                                onChange={e => setFormData({...formData, course: e.target.value})}
                                                className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:border-[#280063] outline-none"
                                            >
                                                <option value="JEE Dropper / Target Batch">Dropper / 12th Pass</option>
                                                <option value="JEE Class 12th (Drona)">Class 12th Integrated</option>
                                                <option value="JEE Class 11th (Arjuna)">Class 11th Foundation</option>
                                                <option value="JEE Pre-Foundation (7th-10th)">Pre-Foundation</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 mb-1">Hostel Needed?</label>
                                            <select 
                                                value={formData.hostel}
                                                onChange={e => setFormData({...formData, hostel: e.target.value})}
                                                className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs bg-white focus:border-[#280063] outline-none"
                                            >
                                                <option value="Yes, AC Residential Hostel">Yes, AC Hostel</option>
                                                <option value="Yes, Air-Cooled Hostel">Yes, Air-Cooled</option>
                                                <option value="Day Scholar">No, Day Scholar</option>
                                            </select>
                                        </div>
                                    </div>

                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting}
                                        className="w-full py-3 px-4 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-extrabold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                                    >
                                        {isSubmitting ? (
                                            <span>Submitting...</span>
                                        ) : (
                                            <>
                                                <span>Confirm Application Request</span>
                                                <Send className="w-4 h-4 text-[#FFCC00]" />
                                            </>
                                        )}
                                    </button>

                                    <p className="text-xs text-slate-400 text-center pt-1">
                                        Protected by Zero-Spam Policy • 100% Confidential
                                    </p>
                                </form>
                            )}

                        </div>
                    </div>
                )}

            </div>
        </>
    );
}
