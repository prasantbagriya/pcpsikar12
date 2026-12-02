import React, { useEffect } from 'react';
import GlobalNavbar from './HomeComponents/HomeNavbar';
import BlogFooter from './HomeComponents/HomeFooter';
import PcpHeroSection from './HomeComponents/PcpHeroSection';
import PcpHomeSlider from './HomeComponents/PcpHomeSlider';
import PcpStatsBanner from './HomeComponents/PcpStatsBanner';
import PcpCoursesSection from './HomeComponents/PcpCoursesSection';
import PcpBriefSection from './HomeComponents/PcpBriefSection';
import PcpThreeYearResultsSection from './HomeComponents/PcpThreeYearResultsSection';
import PcpResultsOrbitSection from './HomeComponents/PcpResultsOrbitSection';
import PcpServicesSection from './HomeComponents/PcpServicesSection';
import PcpFacilitiesSection from './HomeComponents/PcpFacilitiesSection';
import PcpAirAppSection from './HomeComponents/PcpAirAppSection';
import PcpCampusesSection from './HomeComponents/PcpCampusesSection';
import PcpJaipurLaunchSection from './HomeComponents/PcpJaipurLaunchSection';
import PcpInfoHubSection from './HomeComponents/PcpInfoHubSection';
import PcpPsatTestSection from './HomeComponents/PcpPsatTestSection';
import PcpVideoReviewsSection from './HomeComponents/PcpVideoReviewsSection';
import PcpReviewsSection from './HomeComponents/PcpReviewsSection';
import PcpFaqSection from './HomeComponents/PcpFaqSection';

export default function Welcome(props) {
    const { 
        reviewsData = null,
        global_nav = [],
        sliders = [],
        featuredPosts = [],
        morePosts = []
    } = props;

    // Aquafix-Style Global Smooth Scroll Reveal System across entire page
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                }
            });
        }, { 
            threshold: 0.05, 
            rootMargin: '0px 0px -20px 0px' 
        });

        // Query all reveal elements and observe them
        const elements = document.querySelectorAll('.reveal-scroll');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="relative bg-white text-slate-900 min-h-screen font-sans selection:bg-purple-800 selection:text-white overflow-x-clip">
            
            <div className="relative z-10 flex flex-col min-h-screen">
                
                {/* Global Brand Header / Navbar (Crisp White & Compact Height) */}
                <GlobalNavbar global_nav={global_nav} isStandalone={true} />
                
                <main className="flex-1">
                    {/* 1. Hero Section (White) */}
                    <PcpHeroSection />

                    {/* 2. Slide Section (Centered, Rounded Corners) */}
                    <PcpHomeSlider sliders={sliders} />

                    {/* 3. Highlights Strip — 17 Yrs, 10K NEET, 5K JEE (Brand Purple Gradient) */}
                    <PcpStatsBanner />

                    {/* 4. Three Courses (White) */}
                    <div className="cv-auto">
                        <PcpCoursesSection />
                    </div>

                    {/* 4. PCP Sikar Brief Section (Warm Amber Gradient) */}
                    <div className="cv-auto">
                        <PcpBriefSection />
                    </div>

                    {/* 5. Last 3 Years Results — JEE & NEET Separate (White) */}
                    <div className="cv-auto">
                        <PcpThreeYearResultsSection />
                    </div>

                    {/* 6. Meet JEE & NEET Achievers (Brand Purple Gradient) */}
                    <div className="cv-auto">
                        <PcpResultsOrbitSection />
                    </div>

                    {/* 7. Why Choosing PCP Sikar (White) */}
                    <div className="cv-auto">
                        <PcpServicesSection />
                    </div>

                    {/* 8. Facilities in PCP Sikar (Sky/Slate Gradient) */}
                    <div className="cv-auto">
                        <PcpFacilitiesSection />
                    </div>

                    {/* 9. PCP on Air Section (White) */}
                    <div className="cv-auto">
                        <PcpAirAppSection />
                    </div>

                    {/* 10. Three Campuses of PCP Sikar (Brand Purple Gradient) */}
                    <div className="cv-auto">
                        <PcpCampusesSection />
                    </div>

                    {/* 11. Visibility of PCP Sikar Jaipur Campus (White) */}
                    <div className="cv-auto">
                        <PcpJaipurLaunchSection />
                    </div>

                    {/* 12. JEE & NEET Info Hub (Warm Amber Gradient) */}
                    <div className="cv-auto">
                        <PcpInfoHubSection />
                    </div>

                    {/* 13. Test Series Section (White) */}
                    <div className="cv-auto">
                        <PcpPsatTestSection />
                    </div>

                    {/* 14. Video Reviews (White) */}
                    <div className="cv-auto">
                        <PcpVideoReviewsSection />
                    </div>

                    {/* 16. Google Business Reviews (PCP Logo Purple Gradient) */}
                    <div className="cv-auto">
                        <PcpReviewsSection initialData={reviewsData} />
                    </div>

                    {/* 17. FAQ's (White) */}
                    <div className="cv-auto">
                        <PcpFaqSection />
                    </div>
                </main>

                {/* Comprehensive Brand Footer */}
                <div className="cv-auto">
                    <BlogFooter global_nav={global_nav} />
                </div>
            </div>
        </div>
    );
}
