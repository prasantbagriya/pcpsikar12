// @ts-nocheck
import React from 'react';

const DEFAULT_SLIDES = [
    {
        id: 'pcp-jee-slide-2026',
        image_url: '/uploads/pcp/JeeSlide-2026.jpg',
        title: 'JEE Main & Advanced 2026',
        link: '/Best-Coaching-for-JEE-in-Sikar',
    },
    {
        id: 'pcp-neet-slide-2026',
        image_url: '/uploads/pcp/Neet-2026.webp',
        title: 'NEET (UG) 2026 Preparation',
        link: '/courses',
    },
    {
        id: 'pcp-olympiad-slide-2026',
        image_url: '/uploads/2026/08/prince_olympiad_1780x750.jpg',
        title: 'Prince Olympiad 2026',
        link: '/prince-olympiad-2026-talent-discovery-scholarship-exam-for-classes-v-xii',
    },
    {
        id: 'pcp-guide-slide-2026',
        image_url: '/uploads/2026/08/Prince-Olympiad-2026-H.png',
        title: 'Premier Education & Coaching Guide for Sikar',
        link: '/how-to-choose-right-neet-batch-pcp-sikar',
    }
];

export default function PcpHomeSlider({ sliders = [] }) {
    const baseSlides = (sliders && sliders.length > 0) ? sliders : DEFAULT_SLIDES;
    const infiniteSlides = [...baseSlides, ...baseSlides, ...baseSlides];

    return (
        <section
            id="pcp-home-slider-marquee"
            className="w-full bg-white pt-3 sm:pt-4 pb-4 sm:pb-5 overflow-hidden select-none relative"
            aria-label="PCP Continuous Sliding Banners"
        >
            <style>{`
                @keyframes slowScrollRightToLeft {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-33.333333%); }
                }
                .slide-marquee-track {
                    display: flex;
                    gap: 18px;
                    width: max-content;
                    animation: slowScrollRightToLeft 44s linear infinite;
                    will-change: transform;
                }
                .slide-marquee-container:hover .slide-marquee-track {
                    animation-play-state: paused;
                }
                @media (max-width: 640px) {
                    .slide-marquee-track {
                        gap: 12px;
                        animation-duration: 32s;
                    }
                }
            `}</style>

            {/* Gradient Edge Masks for soft fade at screen edges */}
            <div className="absolute top-0 bottom-0 left-0 w-8 sm:w-16 md:w-28 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
            <div className="absolute top-0 bottom-0 right-0 w-8 sm:w-16 md:w-28 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

            {/* Scrolling Track Container */}
            <div className="slide-marquee-container w-full overflow-hidden relative cursor-pointer">
                <div className="slide-marquee-track py-1">
                    {infiniteSlides.map((slide, idx) => {
                        const imgUrl = slide.image_url || slide.raw_image_url || slide.image || slide.coverImage;
                        const slideLink = slide.link || '#';
                        const isExternal = slideLink.startsWith('http');

                        return (
                            <div
                                key={`${slide.id || 'slide'}-${idx}`}
                                className="shrink-0 w-[300px] sm:w-[440px] md:w-[560px] lg:w-[680px] xl:w-[760px] aspect-[2.4/1] rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden shadow-lg shadow-purple-950/10 border border-purple-100/90 bg-slate-900 group"
                            >
                                <a
                                    href={slideLink}
                                    target={isExternal ? '_blank' : '_self'}
                                    rel={isExternal ? 'noopener noreferrer' : undefined}
                                    className="block w-full h-full relative overflow-hidden"
                                    title={slide.title || 'PCP Sikar Announcement'}
                                >
                                    <img
                                        src={imgUrl}
                                        alt={slide.title || 'PCP Sikar Banner'}
                                        loading={idx < 4 ? 'eager' : 'lazy'}
                                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                                        onError={(e) => {
                                            if (slide.raw_image_url && e.target.src !== slide.raw_image_url) {
                                                e.target.src = slide.raw_image_url;
                                            }
                                        }}
                                    />
                                    {/* Subtle Glassmorphic Hover Sheen */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                </a>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
