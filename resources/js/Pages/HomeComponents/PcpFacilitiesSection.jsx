// @ts-nocheck
import React, { useState, useEffect, useRef } from 'react';
import {
    ShieldCheck,
    Building,
    Utensils,
    HeartPulse,
    Laptop,
    BookOpen,
    Trophy,
} from 'lucide-react';

export default function PcpFacilitiesSection() {
    const facilities = [
        {
            number: "01",
            category: "ACADEMICS",
            title: "Smart AC Classrooms",
            badge: "4K Digital Boards",
            image: "/uploads/pcp/pcp_classroom_smart_board.png",
            icon: Building,
            desc: "Acoustically treated lecture theaters with ultra-HD digital smart boards and high-clarity faculty audio systems.",
            specs: ["Acoustic Sound Clarity", "Ultra-HD Digital Boards"]
        },
        {
            number: "02",
            category: "DOUBT SYSTEM",
            title: "12-Hour Daily Doubt Desks",
            badge: "8 AM - 8 PM Non-Stop",
            image: "/uploads/pcp/pcp_doubt_counter_mentoring.png",
            icon: BookOpen,
            desc: "Dedicated personal faculty counters open throughout the day where teachers personally clear individual doubts without token limits.",
            specs: ["1-on-1 Faculty Mentoring", "Daily Zero Backlog"]
        },
        {
            number: "03",
            category: "RESIDENTIAL",
            title: "Secure AC Hostels",
            badge: "Separate Boys & Girls",
            image: "/uploads/pcp/pcp_hostel_study_room.png",
            icon: ShieldCheck,
            desc: "Separate high-security residential wings for boys and girls with AC rooms, study desks, attached washrooms, and round-the-clock wardens.",
            specs: ["Biometric Gate Security", "Supervised Night Studies"]
        },
        {
            number: "04",
            category: "NUTRITION",
            title: "Hygienic Pure-Veg Dining",
            badge: "4 Balanced Meals",
            image: "/uploads/2024/07/best-residential-schools-india-guide.webp",
            icon: Utensils,
            desc: "Nutritious and delicious meals prepared under strict dietitian supervision: breakfast, energetic lunch, evening tea snacks, and balanced dinner.",
            specs: ["Dietitian-Approved Diet", "Spacious Clean Mess"]
        },
        {
            number: "05",
            category: "WELLNESS",
            title: "Sports & Fitness Arena",
            badge: "Cricket & Yoga Grounds",
            image: "/uploads/2024/06/sports-facilities-in-sikar-coaching-institutes.webp",
            icon: Trophy,
            desc: "Expansive green grounds for cricket, basketball, volleyball, badminton, and regular morning yoga to keep students refreshed and stress-free.",
            specs: ["Olympic Sized Grounds", "Morning Yoga Sessions"]
        },
        {
            number: "06",
            category: "TESTING LABS",
            title: "Advanced CBT Testing Labs",
            badge: "Exact NTA Simulation",
            image: "/uploads/2024/09/Best-JEE-Test-Series-2026.webp",
            icon: Laptop,
            desc: "Modern computer labs equipped with high-speed testing software simulating the exact NTA JEE Main and Advanced exam interface.",
            specs: ["Real NTA Test Interface", "Instant Analytics Desk"]
        },
        {
            number: "07",
            category: "HEALTHCARE",
            title: "On-Campus Health Infirmary",
            badge: "24/7 Care & Ambulance",
            image: "/uploads/2026/07/Best-Hospital-in-Sikar.webp",
            icon: HeartPulse,
            desc: "Dedicated first-aid infirmary, routine wellness checkups, emergency ambulance tie-up, and visiting doctors to ensure student well-being.",
            specs: ["Daily Visiting Doctors", "Emergency Ambulance"]
        }
    ];

    const total = facilities.length;
    const [activeIndex, setActiveIndex] = useState(1); // Default center on 2nd card (Doubt Desks)
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef(null);
    const [cardWidth, setCardWidth] = useState(380);
    const CARD_GAP = 24;

    // Dynamically calculate responsive card width
    useEffect(() => {
        const updateWidth = () => {
            if (containerRef.current) {
                const containerWidth = containerRef.current.offsetWidth;
                if (containerWidth < 640) {
                    setCardWidth(Math.min(330, containerWidth - 48));
                } else if (containerWidth < 1024) {
                    setCardWidth(340);
                } else {
                    setCardWidth(380);
                }
            }
        };

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    // Auto-advance carousel smoothly every 4.2 seconds
    useEffect(() => {
        if (isHovered) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % total);
        }, 4200);
        return () => clearInterval(timer);
    }, [isHovered, total]);

    const handlePrev = () => {
        setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % total);
    };

    // Calculate translateX so activeIndex is always centered in container
    const containerWidth = containerRef.current ? containerRef.current.offsetWidth : 1200;
    const centerOffset = containerWidth / 2;
    const activeCardMidpoint = activeIndex * (cardWidth + CARD_GAP) + (cardWidth / 2);
    const translateX = centerOffset - activeCardMidpoint;

    // Touch swipe support for mobile
    const touchStartX = useRef(0);
    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const handleTouchEnd = (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX.current - touchEndX;
        if (diff > 50) {
            handleNext();
        } else if (diff < -50) {
            handlePrev();
        }
    };

    return (
        <section
            id="facilities"
            className="py-10 sm:py-12 lg:py-14 bg-gradient-to-b from-[#f7f2fb] via-[#fbf8fe] to-[#f4edfa] text-slate-900 font-sans relative overflow-hidden select-none border-y border-purple-100/70"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Subtle soft brand ambient glows */}
            <div className="absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/40 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/35 rounded-full blur-[100px] pointer-events-none" />

            <div ref={containerRef} className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* 1. SECTION HEADER: Compact Typography (Without bulky eyebrow pill or extra padding) */}
                <div className="max-w-3xl mx-auto text-center mb-5 sm:mb-6">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                        Here Are Some Facilities Why{' '}
                        <span className="text-[#280063]">
                            You Should Choose PCP Sikar
                        </span>
                    </h2>

                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-xl mx-auto">
                        State-of-the-art infrastructure built for distraction-free NEET &amp; JEE preparation.
                    </p>
                </div>

                {/* 2. CENTER-FOCUSED CAROUSEL VIEWPORT */}
                <div
                    className="relative w-full overflow-visible py-2 sm:py-3"
                    onTouchStart={handleTouchStart}
                    onTouchEnd={handleTouchEnd}
                >
                    <div
                        className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                            gap: `${CARD_GAP}px`,
                            transform: `translate3d(${translateX}px, 0, 0)`
                        }}
                    >
                        {facilities.map((facility, idx) => {
                            const isCenter = idx === activeIndex;

                            return (
                                <div
                                    key={facility.number}
                                    onClick={() => setActiveIndex(idx)}
                                    style={{ width: `${cardWidth}px` }}
                                    className={`shrink-0 rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-500 cursor-pointer relative ${
                                        isCenter
                                            ? 'bg-white text-slate-900 border-2 border-[#280063] shadow-[0_22px_50px_-15px_rgba(46,8,84,0.22)] ring-4 ring-purple-200/80 scale-[1.03] sm:scale-105 z-30'
                                            : 'bg-white text-slate-900 border border-purple-100 shadow-[0_4px_20px_-4px_rgba(46,8,84,0.06)] opacity-90 hover:opacity-100 hover:scale-[1.01] hover:shadow-md hover:border-purple-200 z-10'
                                    }`}
                                >
                                    {/* TOP SECTION: Clean Headline & Description Directly */}
                                    <div>
                                        {/* Card Title */}
                                        <h3 className={`text-base sm:text-lg lg:text-xl font-black tracking-tight leading-snug mb-1.5 transition-colors ${
                                            isCenter ? 'text-[#280063]' : 'text-slate-900'
                                        }`}>
                                            {facility.title}
                                        </h3>

                                        {/* Card Description */}
                                        <p className="text-xs sm:text-xs font-normal leading-relaxed mb-3 line-clamp-2 text-slate-600">
                                            {facility.desc}
                                        </p>
                                    </div>

                                    {/* MIDDLE / VISUAL AREA: Facility Photo */}
                                    <div className="my-1">
                                        <div className={`relative w-full aspect-[16/9.5] rounded-xl overflow-hidden border transition-all duration-500 ${
                                            isCenter
                                                ? 'border-purple-200 shadow-sm scale-100'
                                                : 'border-slate-100 opacity-95'
                                        }`}>
                                            <img
                                                src={facility.image}
                                                alt={facility.title}
                                                className={`w-full h-full object-cover transform transition-transform duration-700 ${
                                                    isCenter ? 'scale-105' : 'scale-100'
                                                }`}
                                                loading="lazy"
                                                onError={(e) => {
                                                    e.currentTarget.src = '/uploads/pcp/pcp_classroom_smart_board.png';
                                                }}
                                            />
                                            {/* Feature Badge inside Image */}
                                            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between">
                                                <span className={`text-xs sm:text-xs font-bold px-2 py-0.5 rounded-md backdrop-blur-xs shadow-xs ${
                                                    isCenter
                                                        ? 'bg-[#280063] text-amber-300 border border-purple-400/30'
                                                        : 'bg-black/70 text-white border border-white/20'
                                                }`}>
                                                    {facility.badge}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
}
