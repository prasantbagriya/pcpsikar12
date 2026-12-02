// @ts-nocheck
import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import GlobalNavbar from '../../NextComponents/GlobalNavbar';
import BlogFooter from '../../NextComponents/BlogFooter';
import {
    ArrowRight,
    ArrowUpRight,
    Building2,
    Check,
    CheckCircle2,
    Clock,
    Compass,
    Copy,
    Lock,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

const CAMPUS_CARDS = [
    {
        id: 'palwas',
        title: 'Palwas Road Headquarters',
        category: 'Main Residential Campus',
        phone: '9610-89-2222',
        phoneSec: '9610-61-2222',
        email: 'pcpsikar@gmail.com',
        address: 'Palwas Road, Sikar (Raj.) 332001',
        badge: '100+ Acre HQ',
        timings: '8:00 AM – 8:00 PM (All 7 Days)',
        mapUrl: 'https://maps.google.com/?q=PCP+Sikar+Palwas+Road+Sikar+Rajasthan',
        embedUrl: 'https://www.google.com/maps?q=Prince+Eduhub+Palwas+Road+Sikar&output=embed',
        formCampus: 'Palwas Road Residential HQ, Sikar',
        highlights: ['AC Residential Hostels', '500+ NTA CBT Labs', '12-Hr Doubt Desks'],
    },
    {
        id: 'piprali',
        title: 'Piprali Road Classroom Wing',
        category: 'Classroom & Test Center',
        phone: '9610-53-2222',
        phoneSec: '9610-83-2222',
        email: 'pcppalwasroad@gmail.com',
        address: 'Elenza Heights, Piprali Road, Sikar',
        badge: 'Coaching Hub',
        timings: '8:00 AM – 8:00 PM (All 7 Days)',
        mapUrl: 'https://maps.google.com/?q=PCP+Piprali+Road+Sikar+Rajasthan',
        embedUrl: 'https://www.google.com/maps?q=PCP+Sikar+Piprali+Road+Sikar&output=embed',
        formCampus: 'Piprali Road Campus, Sikar',
        highlights: ['Smart Classrooms', 'Dedicated Test Wing', 'Parent Counseling Lounge'],
    },
    {
        id: 'jaipur',
        title: 'Jaipur Gopalpura Center',
        category: 'Metro Target Division',
        phone: '9610-57-2222',
        phoneSec: '9610-83-2222',
        email: 'pcpjaipur1@gmail.com',
        address: 'Balaji Tower, Gopalpura Bypass, Jaipur',
        badge: 'Jaipur Center',
        timings: '8:30 AM – 7:30 PM (Mon – Sun)',
        mapUrl: 'https://maps.google.com/?q=PCP+Jaipur+Gopalpura+Bypass+Jaipur',
        embedUrl: 'https://www.google.com/maps?q=Gopalpura+Bypass+Jaipur+Rajasthan&output=embed',
        formCampus: 'Jaipur Gopalpura Bypass Center',
        highlights: ['Sikar Resident Faculty', 'Metro Day-Scholar Wing', 'Weekend CBT Series'],
    },
    {
        id: 'helpline',
        title: 'Central Admissions Desk',
        category: 'Instant Phone & WhatsApp Support',
        phone: '9610-89-2222',
        phoneSec: '1800-123-2222',
        email: 'info@sikareducationhub.com',
        address: 'Open 8:00 AM to 8:00 PM (All 7 Days)',
        badge: 'Quick Helpline',
        timings: '15–30 Min Callback Guarantee',
        mapUrl: 'https://maps.google.com/?q=PCP+Sikar+Palwas+Road+Sikar+Rajasthan',
        embedUrl: 'https://www.google.com/maps?q=Prince+Eduhub+Palwas+Road+Sikar&output=embed',
        formCampus: 'Palwas Road Residential HQ, Sikar',
        highlights: ['Fee & P-SAT Guidance', 'Hostel Walk-through', 'Batch Selection Help'],
    },
];

const QUICK_TOPICS = [
    'NEET-UG Admission',
    'IIT-JEE Batch',
    'Hostel & Fee Inquiry',
    'P-SAT Scholarship',
    'Book Campus Visit',
];

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [copiedPhone, setCopiedPhone] = useState(null);
    const [activeMapCampusId, setActiveMapCampusId] = useState('palwas');
    const [selectedTopic, setSelectedTopic] = useState('NEET-UG Admission');
    const [formData, setFormData] = useState({
        student_name: '',
        phone: '',
        course: 'NEET-UG Medical',
        campus: 'Palwas Road Residential HQ, Sikar',
        message: '',
    });

    const activeMapCampus =
        CAMPUS_CARDS.find((c) => c.id === activeMapCampusId) || CAMPUS_CARDS[0];

    const handleCopyPhone = (phone) => {
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            navigator.clipboard.writeText(phone.replace(/-/g, ''));
            setCopiedPhone(phone);
            setTimeout(() => setCopiedPhone(null), 1800);
        }
    };

    const handleSelectCampusForInquiry = (camp) => {
        setFormData((prev) => ({ ...prev, campus: camp.formCampus }));
        const formEl = document.getElementById('counseling-form');
        if (formEl) {
            formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (!formData.student_name.trim() || !formData.phone.trim()) {
            setErrorMsg('Please enter both student name and mobile number.');
            return;
        }

        setIsSubmitting(true);
        try {
            const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
            const resp = await fetch(`${basePath}/api/inquiries`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN':
                        document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    student_name: formData.student_name,
                    phone: formData.phone,
                    course: `${formData.course} (${formData.campus})`,
                    business_name: 'PCP Sikar',
                    source: 'contact_page_form',
                    message: `Topic: ${selectedTopic} | Preferred Campus: ${formData.campus} | Query: ${formData.message}`,
                }),
            });
            const data = await resp.json();
            if (data.success) {
                setSubmitted(true);
            } else {
                setErrorMsg(data.message || 'Unable to submit right now. Please call 9610-89-2222.');
            }
        } catch (err) {
            console.error(err);
            setErrorMsg('Network error. Please call our helpline directly on 9610-89-2222.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-white min-h-screen flex flex-col font-sans text-slate-900 selection:bg-[#280063] selection:text-white">
            <Head>
                <title>Contact Us &amp; Campus Helpline | PCP Sikar &amp; Sikar Education Hub</title>
                <meta
                    name="description"
                    content="Get in touch with PCP Sikar and Sikar Education Hub. Palwas Road HQ, Piprali Road campus, and Jaipur center helplines, location maps, and admission counselor contact."
                />
            </Head>

            <GlobalNavbar />

            <main className="flex-1 pt-16 sm:pt-20">
                {/* ========================================================================= */}
                {/* 1. EDITORIAL HERO SECTION — Unified PCP White + Lavender Radial Theme     */}
                {/* ========================================================================= */}
                <section
                    style={{
                        backgroundImage:
                            'radial-gradient(ellipse 70% 72% at 50% 18%, rgba(124, 58, 237, 0.13) 0%, rgba(167, 139, 250, 0.06) 45%, rgba(255, 255, 255, 0) 78%), linear-gradient(180deg, #ffffff 0%, #E0DCFF 75%, #faf8fe 100%)',
                    }}
                    className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-purple-100/80 overflow-hidden"
                >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-bold uppercase tracking-wider mb-5 shadow-2xs">
                            <Sparkles className="w-3.5 h-3.5 text-[#280063]" />
                            <span>Admission Helpline &amp; Campus Visits • Open All 7 Days</span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-slate-900 tracking-tight leading-[1.1] max-w-4xl mx-auto m-0">
                            We’re Here to Guide Your{' '}
                            <span className="text-[#280063] underline decoration-[#280063]/30 decoration-4 underline-offset-8 inline-block">
                                Medical &amp; IIT Journey
                            </span>
                        </h1>

                        <p className="mt-5 text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
                            Visit our 100+ acre residential Sikar headquarters, speak directly with senior faculty counselors, or get instant batch, hostel, and P-SAT scholarship guidance.
                        </p>

                        {/* Primary Action Buttons */}
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                            <a
                                href="tel:+919610892222"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-sm shadow-sm transition-all no-underline"
                            >
                                <Phone className="w-4 h-4" />
                                <span>Call Helpline: 9610-89-2222</span>
                            </a>

                            <a
                                href="https://wa.me/919610892222?text=Hello%20PCP%20Sikar,%20I%20want%20to%20know%20more%20about%20admissions."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all no-underline"
                            >
                                <MessageSquare className="w-4 h-4" />
                                <span>Chat on WhatsApp</span>
                            </a>

                            <a
                                href="#campus-map"
                                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#E0DCFF] text-[#280063] border border-purple-200 font-bold text-sm transition-all no-underline"
                            >
                                <MapPin className="w-4 h-4" />
                                <span>Campus Locations</span>
                            </a>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 2. 4 CAMPUS & HELPLINE CARDS WITH COPY & DIRECT INQUIRY SELECTION         */}
                {/* ========================================================================= */}
                <section className="py-10 sm:py-12 bg-[#E0DCFF] border-b border-purple-100/80">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {CAMPUS_CARDS.map((camp) => (
                                <div
                                    key={camp.id}
                                    className="bg-white rounded-2xl p-5 border border-purple-200/70 hover:border-[#280063]/60 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-bold uppercase tracking-wider border border-purple-200/60">
                                                <Building2 className="w-3 h-3 text-[#280063]" />
                                                <span>{camp.badge}</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                Active
                                            </span>
                                        </div>

                                        <h3 className="font-black text-slate-900 text-base mb-0.5 leading-snug">
                                            {camp.title}
                                        </h3>
                                        <p className="text-xs text-[#280063] font-bold mb-3">
                                            {camp.category}
                                        </p>

                                        <div className="space-y-2 text-xs text-slate-600 mb-4">
                                            <div className="flex items-start gap-2">
                                                <MapPin className="w-3.5 h-3.5 text-[#280063] shrink-0 mt-0.5" />
                                                <span className="leading-snug">{camp.address}</span>
                                            </div>
                                            <div className="flex items-start gap-2">
                                                <Clock className="w-3.5 h-3.5 text-[#280063] shrink-0 mt-0.5" />
                                                <span>{camp.timings}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-3.5 border-t border-purple-100 space-y-2.5 text-xs">
                                        <div className="flex items-center justify-between gap-2">
                                            <a
                                                href={`tel:${camp.phone.replace(/-/g, '')}`}
                                                className="font-black text-[#280063] hover:text-[#280063] no-underline"
                                            >
                                                {camp.phone}
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => handleCopyPhone(camp.phone)}
                                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#E0DCFF] hover:bg-purple-100/70 text-xs font-bold text-slate-600 hover:text-[#280063] border border-purple-100 cursor-pointer transition-colors"
                                                title="Copy helpline number"
                                            >
                                                {copiedPhone === camp.phone ? (
                                                    <>
                                                        <Check className="w-3 h-3 text-emerald-600" />
                                                        <span className="text-emerald-700">Copied</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="w-3 h-3" />
                                                        <span>Copy</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between gap-2">
                                            <a
                                                href={`mailto:${camp.email}`}
                                                className="font-medium text-slate-600 hover:text-[#280063] truncate max-w-[160px] no-underline"
                                            >
                                                {camp.email}
                                            </a>
                                            <button
                                                type="button"
                                                onClick={() => handleSelectCampusForInquiry(camp)}
                                                className="text-xs font-bold text-[#280063] hover:underline inline-flex items-center gap-0.5 cursor-pointer bg-transparent border-0 p-0 shrink-0"
                                            >
                                                <span>Inquire</span>
                                                <ArrowUpRight className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 3. MAIN CONTENT: GUIDANCE STEPS + DIRECT COUNSELING INQUIRY FORM         */}
                {/* ========================================================================= */}
                <section id="counseling-form" className="py-14 sm:py-20 bg-white scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                            {/* Left Column: Guidance & 3-Step Admission Flow */}
                            <div className="lg:col-span-5 space-y-7">
                                <div>
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-bold uppercase tracking-wider mb-3 border border-purple-200/70">
                                        <ShieldCheck className="w-3.5 h-3.5 text-[#280063]" />
                                        <span>Direct Admission Desk</span>
                                    </span>
                                    <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight m-0">
                                        Plan Your Campus Visit or{' '}
                                        <span className="text-[#280063]">Request Counseling</span>
                                    </h2>
                                    <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                                        Our senior academic counselors provide transparent evaluation of your child’s stream selection, dropper batch eligibility, and residential hostel arrangements.
                                    </p>
                                </div>

                                {/* 3-Step Compact Process */}
                                <div className="rounded-2xl bg-[#E0DCFF] border border-purple-200/70 p-5 space-y-4">
                                    <h4 className="text-xs font-black text-[#280063] uppercase tracking-wider m-0">
                                        How Our Counseling Works:
                                    </h4>
                                    {[
                                        {
                                            step: '01',
                                            title: 'Submit Your Details',
                                            desc: 'Share your target exam (NEET / JEE / Pre-Foundation) and preferred campus.',
                                        },
                                        {
                                            step: '02',
                                            title: '15–30 Min Expert Callback',
                                            desc: 'A senior academic counselor calls with batch timings, fee structure & P-SAT scholarship options.',
                                        },
                                        {
                                            step: '03',
                                            title: 'Guided Campus & Hostel Tour',
                                            desc: 'Inspect classrooms, 500+ NTA CBT labs, steam mess, and residential hostels in person.',
                                        },
                                    ].map((s) => (
                                        <div key={s.step} className="flex items-start gap-3.5">
                                            <span className="w-7 h-7 rounded-lg bg-[#280063] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                                                {s.step}
                                            </span>
                                            <div>
                                                <div className="text-sm font-black text-slate-900">
                                                    {s.title}
                                                </div>
                                                <div className="text-xs text-slate-600 leading-relaxed mt-0.5">
                                                    {s.desc}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Direct FAQ Prompt Card */}
                                <div className="rounded-2xl p-6 bg-gradient-to-br from-[#280063] via-[#280063] to-[#280063] text-white shadow-lg">
                                    <h3 className="font-black text-lg m-0 mb-1.5">
                                        Have Questions About Hostels &amp; Results?
                                    </h3>
                                    <p className="text-purple-100 text-xs sm:text-sm mb-4 leading-relaxed font-normal m-0">
                                        Explore our verified NEET &amp; IIT-JEE results, 12-hour faculty doubt desks, and parent FAQs before you visit.
                                    </p>
                                    <div className="flex flex-wrap gap-2.5">
                                        <Link
                                            href="/results"
                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#280063] hover:bg-amber-300 font-bold text-xs transition-colors no-underline"
                                        >
                                            <span>Explore Results</span>
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                        <Link
                                            href="/gallery"
                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-bold text-xs transition-colors no-underline"
                                        >
                                            <span>Campus Gallery</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Upgraded Interactive Inquiry Form */}
                            <div className="lg:col-span-7">
                                <div className="bg-[#E0DCFF] rounded-3xl p-6 sm:p-10 border border-purple-200/80 shadow-sm">
                                    {submitted ? (
                                        <div className="text-center py-12 space-y-4">
                                            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center border-2 border-emerald-200 shadow-sm">
                                                <CheckCircle2 className="w-8 h-8" />
                                            </div>
                                            <h3 className="text-2xl font-black text-slate-900">
                                                Inquiry Received!
                                            </h3>
                                            <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                                                Thank you, <strong>{formData.student_name}</strong>. A senior academic counselor from PCP Sikar will call you shortly on <strong>{formData.phone}</strong>.
                                            </p>
                                            <div className="pt-4 flex flex-wrap justify-center gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() => setSubmitted(false)}
                                                    className="px-5 py-2.5 rounded-xl bg-white hover:bg-purple-50 text-[#280063] font-bold text-xs border border-purple-200 transition-colors cursor-pointer"
                                                >
                                                    Submit Another Query
                                                </button>
                                                <a
                                                    href="https://wa.me/919610892222"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors no-underline inline-flex items-center gap-1.5"
                                                >
                                                    <MessageSquare className="w-3.5 h-3.5" />
                                                    <span>Chat on WhatsApp</span>
                                                </a>
                                            </div>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-5">
                                            <div>
                                                <span className="text-xs font-bold text-[#280063] uppercase tracking-wider block mb-1">
                                                    Direct Student &amp; Parent Form
                                                </span>
                                                <h3 className="text-2xl font-black text-slate-900 tracking-tight m-0">
                                                    Send Us An Inquiry
                                                </h3>
                                                <p className="text-xs text-slate-500 mt-1 m-0">
                                                    Fill your details below. Our Sikar/Jaipur admission desk typically responds within 15–30 minutes.
                                                </p>
                                            </div>

                                            {/* Quick Topic Intent Chips */}
                                            <div>
                                                <span className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">
                                                    Select Topic
                                                </span>
                                                <div className="flex flex-wrap gap-2">
                                                    {QUICK_TOPICS.map((topic) => {
                                                        const active = selectedTopic === topic;
                                                        return (
                                                            <button
                                                                key={topic}
                                                                type="button"
                                                                onClick={() => setSelectedTopic(topic)}
                                                                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                                                                    active
                                                                        ? 'bg-[#280063] text-white border-[#280063] shadow-2xs'
                                                                        : 'bg-white text-slate-700 border-purple-200/80 hover:border-[#280063]/40 hover:text-[#280063]'
                                                                }`}
                                                            >
                                                                {topic}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                                                        Student Full Name *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={formData.student_name}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                student_name: e.target.value,
                                                            })
                                                        }
                                                        placeholder="e.g. Aman Sharma"
                                                        className="w-full px-4 py-3 rounded-xl border border-purple-200/90 bg-white text-slate-900 text-sm focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                                                        WhatsApp Mobile Number *
                                                    </label>
                                                    <input
                                                        type="tel"
                                                        required
                                                        value={formData.phone}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                phone: e.target.value,
                                                            })
                                                        }
                                                        placeholder="10-digit mobile number"
                                                        className="w-full px-4 py-3 rounded-xl border border-purple-200/90 bg-white text-slate-900 text-sm focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                                                        Course of Interest
                                                    </label>
                                                    <select
                                                        value={formData.course}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                course: e.target.value,
                                                            })
                                                        }
                                                        className="w-full px-4 py-3 rounded-xl border border-purple-200/90 bg-white text-slate-900 text-sm focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
                                                    >
                                                        <option value="NEET-UG Medical">
                                                            NEET-UG Medical (11th, 12th &amp; Target)
                                                        </option>
                                                        <option value="IIT-JEE Engineering">
                                                            IIT-JEE Engineering (Main + Advanced)
                                                        </option>
                                                        <option value="Pre-Foundation">
                                                            Pre-Foundation (Class 5th - 10th)
                                                        </option>
                                                        <option value="NDA Defence Academy">
                                                            NDA &amp; Defence Academy (Prince)
                                                        </option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                                                        Preferred Campus
                                                    </label>
                                                    <select
                                                        value={formData.campus}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                campus: e.target.value,
                                                            })
                                                        }
                                                        className="w-full px-4 py-3 rounded-xl border border-purple-200/90 bg-white text-slate-900 text-sm focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
                                                    >
                                                        <option value="Palwas Road Residential HQ, Sikar">
                                                            Palwas Road Residential HQ, Sikar
                                                        </option>
                                                        <option value="Piprali Road Campus, Sikar">
                                                            Piprali Road Campus, Sikar
                                                        </option>
                                                        <option value="Jaipur Gopalpura Bypass Center">
                                                            Jaipur Gopalpura Bypass Center
                                                        </option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                                                    Your Question or Hostel Requirements (Optional)
                                                </label>
                                                <textarea
                                                    rows={4}
                                                    value={formData.message}
                                                    onChange={(e) =>
                                                        setFormData({
                                                            ...formData,
                                                            message: e.target.value,
                                                        })
                                                    }
                                                    placeholder="Ask about batch timings, hostel accommodation, dropper batches, or fee concessions..."
                                                    className="w-full px-4 py-3 rounded-xl border border-purple-200/90 bg-white text-slate-900 text-sm focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
                                                />
                                            </div>

                                            {errorMsg && (
                                                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                                                    {errorMsg}
                                                </div>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="w-full py-3.5 px-6 rounded-xl font-black text-sm bg-[#280063] hover:bg-[#280063] text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                        <span>Submitting Details...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>Submit Counseling Inquiry</span>
                                                        <Send className="w-4 h-4" />
                                                    </>
                                                )}
                                            </button>

                                            <div className="text-center pt-1">
                                                <span className="text-xs text-slate-500 font-medium inline-flex items-center justify-center gap-1">
                                                    <Lock className="w-3 h-3 text-slate-400 shrink-0" />
                                                    <span>
                                                        Your contact information is 100% private. PCP Sikar never shares student phone numbers.
                                                    </span>
                                                </span>
                                            </div>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ========================================================================= */}
                {/* 4. INTERACTIVE 3-CAMPUS LOCATION & MAP FINDER                             */}
                {/* ========================================================================= */}
                <section id="campus-map" className="py-14 sm:py-20 bg-[#E0DCFF] border-t border-purple-100 scroll-mt-16">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                            <div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#280063] text-xs font-bold uppercase tracking-wider mb-2.5 border border-purple-100">
                                    <Compass className="w-3.5 h-3.5 text-[#280063]" />
                                    <span>Campus Locator • Sikar &amp; Jaipur</span>
                                </span>
                                <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-black text-slate-900 tracking-tight m-0">
                                    Find Us on <span className="text-[#280063]">Google Maps</span>
                                </h2>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {CAMPUS_CARDS.slice(0, 3).map((camp) => (
                                    <button
                                        key={`map-tab-${camp.id}`}
                                        type="button"
                                        onClick={() => setActiveMapCampusId(camp.id)}
                                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                                            activeMapCampusId === camp.id
                                                ? 'bg-[#280063] text-white border-[#280063] shadow-xs'
                                                : 'bg-white text-slate-700 border-purple-200/80 hover:text-[#280063]'
                                        }`}
                                    >
                                        {camp.title.split(' ')[0]} {camp.title.split(' ')[1]}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white rounded-3xl p-4 sm:p-6 border border-purple-200/70 shadow-xs">
                            <div className="lg:col-span-4 flex flex-col justify-between p-2 sm:p-4 space-y-5">
                                <div className="space-y-3">
                                    <span className="inline-block px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-bold uppercase tracking-wider">
                                        {activeMapCampus.badge}
                                    </span>
                                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 m-0">
                                        {activeMapCampus.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
                                        {activeMapCampus.address}
                                    </p>

                                    <div className="flex flex-wrap gap-1.5 pt-2">
                                        {(activeMapCampus.highlights || []).map((hl) => (
                                            <span
                                                key={hl}
                                                className="px-2.5 py-1 rounded-lg bg-[#E0DCFF] border border-purple-100 text-xs font-bold text-[#280063]"
                                            >
                                                ✓ {hl}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-purple-100 space-y-3">
                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-slate-500 font-medium">Direct Helpline</span>
                                        <a
                                            href={`tel:${activeMapCampus.phone.replace(/-/g, '')}`}
                                            className="font-black text-[#280063] no-underline"
                                        >
                                            {activeMapCampus.phone}
                                        </a>
                                    </div>
                                    <a
                                        href={activeMapCampus.mapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs transition-colors no-underline"
                                    >
                                        <span>Open Directions in Google Maps</span>
                                        <ArrowUpRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>

                            <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#E0DCFF] border border-purple-100 min-h-[300px] sm:min-h-[360px]">
                                <iframe
                                    key={activeMapCampus.id}
                                    title={activeMapCampus.title}
                                    src={activeMapCampus.embedUrl}
                                    className="w-full h-full min-h-[300px] sm:min-h-[360px] border-0"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <BlogFooter />
        </div>
    );
}
