// @ts-nocheck
"use client"

import React, { useState } from "react"
import ElasticMesh from "./ElasticMesh"
import { 
  MapPin, 
  Phone, 
  Mail, 
  ExternalLink, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  CheckCircle2, 
  Award, 
  GraduationCap, 
  ChevronRight,
  Clock,
  Send,
  Trophy,
  Star
} from "lucide-react"
import { Facebook, Twitter, Instagram, Youtube } from "../../NextComponents/BrandIcons"

export default function HomeFooter({ global_nav: passedNav }) {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (pathname?.startsWith('/blog/admin')) {
    return null;
  }

  const getLinkHref = (page) => {
    if (!page) return '#';
    if (page.startsWith('http://') || page.startsWith('https://')) return page;
    if (page.startsWith('/')) return page;
    const basePath = typeof window !== 'undefined' && window.BASE_PATH ? window.BASE_PATH : '';
    if (page === 'landing' || page === '/') return (basePath || '') + '/';
    return (basePath || '') + '/' + page;
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
    }, 2500);
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#E0DCFF] via-white to-[#E0DCFF] text-slate-800 pt-14 pb-2 sm:pb-3 overflow-hidden w-full border-t border-purple-200/90 font-sans selection:bg-[#280063] selection:text-white select-none">
      
      {/* 1. SIDE LIGHTING EFFECTS IN OUR ORIGINAL THEME (Purple & Iris Lighting Glow) */}
      {/* Left-Side Luminous Spotlight */}
      <div 
        className="absolute top-1/4 -left-20 w-[550px] h-[550px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-6 -left-10 w-[420px] h-[420px] bg-purple-100/50 rounded-full blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Right-Side Luminous Spotlight */}
      <div 
        className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#280063]/15 rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-10 -right-10 w-[450px] h-[450px] bg-purple-200/35 rounded-full blur-[130px] pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Top Luminous Edge Glow Line in Brand Colors */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#280063]/60 via-[#280063]/60 to-transparent" />

      <div className="w-full max-w-[1520px] mx-auto relative z-10 px-4 sm:px-6 lg:px-8 pt-8">



        {/* 4. Main Footer Columns (2 Columns on Mobile for Links, 4 Columns on Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 lg:gap-x-6 xl:gap-x-8 gap-y-10 lg:gap-y-0 mb-14 items-start">
          
          {/* Brand Identity & Typography in Our Theme */}
          <div className="col-span-2 lg:col-span-1 space-y-4">
            
            {/* Pure Typographic Brand Identity formatted matching Hero & Official Branding */}
            <div className="flex flex-col items-start gap-1">
              <span className="text-xs sm:text-[13px] font-bold text-[#280063] tracking-wide">
                Your Search will End Here...
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <h2 className="text-3xl sm:text-4xl font-black text-[#280063] tracking-tight leading-none">
                  PCP <span className="text-[#990100]">SIKAR</span>
                </h2>
                <div className="px-2.5 py-1 rounded-md bg-[#FFCC00] text-slate-950 text-xs font-black uppercase tracking-wider shadow-sm">
                  IIT-JEE • NEET
                </div>
              </div>
              <p className="text-xs text-[#280063] font-bold tracking-wider uppercase mt-1">
                Premier Division of Prince Eduhub • Sikar &amp; Jaipur
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal pt-1 max-w-xl lg:max-w-none">
              <strong>PCP Sikar (Prince Career Pioneer)</strong> is North India's premier classroom coaching institute for NEET-UG and IIT-JEE, operational since 2009. Running under the visionary aegis of <strong>Prince Eduhub</strong> (25+ years of academic excellence in Sikar, Rajasthan).
            </p>

            {/* Social Media Pills */}
            <div className="flex items-center gap-2 pt-1">
              {[
                { Icon: Facebook, url: 'https://www.facebook.com/pcpsikar', name: 'Facebook' },
                { Icon: Youtube, url: 'https://www.youtube.com/@pcpsikar', name: 'YouTube' },
                { Icon: Instagram, url: 'https://www.instagram.com/pcp_sikar', name: 'Instagram' },
                { Icon: Twitter, url: 'https://x.com/pcp_sikar', name: 'X' },
              ].map(({ Icon, url, name }, i) => (
                <a 
                  key={i} 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={`PCP Sikar on ${name}`}
                  className="w-9 h-9 rounded-full bg-white border border-purple-200/90 flex items-center justify-center text-[#280063] hover:text-white hover:bg-[#280063] hover:border-[#280063] transition-all duration-200 shadow-2xs hover:scale-105"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

          </div>

          {/* Academic Wings (col-span-1 on mobile: 2-column layout for links) */}
          <div className="col-span-1 space-y-3">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
              <span>Courses &amp; Batches</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-xs text-slate-700 list-none p-0 m-0 font-semibold">
              <li>
                <a href={getLinkHref('courses/neet-ug')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  NEET-UG Target (Pre-Medical)
                </a>
              </li>
              <li>
                <a href={getLinkHref('courses/neet-ug')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  NEET Droppers &amp; Repeaters Batch
                </a>
              </li>
              <li>
                <a href={getLinkHref('courses/iit-jee')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  IIT-JEE (Main + Advanced)
                </a>
              </li>
              <li>
                <a href={getLinkHref('courses/iit-jee')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  JEE Repeater / Drop Batch
                </a>
              </li>
              <li>
                <a href={getLinkHref('courses/pre-foundation')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Pre-Foundation (Class 5th to 10th)
                </a>
              </li>
              <li>
                <a href={getLinkHref('courses/nda-defence')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Prince Defence Academy (NDA)
                </a>
              </li>
              <li>
                <a href={getLinkHref('fee-structure')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Fee Structure & Scholarships
                </a>
              </li>
              <li>
                <a href={getLinkHref('courses')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform font-bold text-[#280063]">
                  Explore All Programs →
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links & Resources (col-span-1 on mobile: 2-column layout for links) */}
          <div className="col-span-1 space-y-3">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[#280063] shrink-0"></span>
              <span>Quick Links</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-xs text-slate-700 list-none p-0 m-0 font-semibold">
              <li>
                <a href={getLinkHref('results')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform font-bold text-[#280063]">
                  PCP Sikar Results (All Streams)
                </a>
              </li>
              <li>
                <a href={getLinkHref('results/jee-main')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  JEE Main Results: Yearwise
                </a>
              </li>
              <li>
                <a href={getLinkHref('results/jee-advanced')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  JEE Advanced Results: Yearwise
                </a>
              </li>
              <li>
                <a href={getLinkHref('results/neet')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  NEET-UG Results: Yearwise
                </a>
              </li>
              <li>
                <a href="#results-orbit" className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  PCP Hall of Fame
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Our Campus Journey
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#280063] hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                  <span>Google Reviews (4.6</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" />
                  <span>)</span>
                </a>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href={getLinkHref('about-us')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  About Prince Eduhub
                </a>
              </li>
              <li>
                <a href={getLinkHref('jaipur')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  PCP Jaipur (Gopalpura)
                </a>
              </li>
              <li>
                <a href={getLinkHref('fee-structure#scholarship-calculator')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Scholarship Calculator
                </a>
              </li>
              <li>
                <a href={getLinkHref('contact')} className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Contact Counseling Desks
                </a>
              </li>
              <li>
                <a href="https://pcpsikar.com/" target="_blank" rel="noreferrer" className="hover:text-[#280063] hover:translate-x-1 inline-block transition-transform">
                  Official Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Admissions Newsletter & Support (col-span-2 on mobile, col-span-1 on desktop) */}
          <div className="col-span-2 lg:col-span-1 space-y-3">
            <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
              <span>Admissions Updates</span>
            </h4>
            
            <p className="text-xs text-slate-700 leading-relaxed font-normal max-w-lg lg:max-w-none">
              Receive updates on NEET/JEE exam alerts, answer keys, and P-SAT scholarship dates.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-[#280063] font-bold flex items-center gap-2 shadow-2xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2 max-w-md lg:max-w-none">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter parent/student email"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-purple-200/90 text-slate-900 placeholder:text-slate-500 text-xs focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-gradient-to-r from-[#280063] to-[#280063] hover:from-[#280063] hover:to-[#4931b0] text-white font-bold text-xs flex items-center gap-1 transition-all"
                  >
                    <span>Join</span>
                    <Send className="w-3 h-3" />
                  </button>
                </div>
                <span className="text-xs text-slate-600 font-medium block">
                  Official alerts only. No spam. Unsubscribe anytime.
                </span>
              </form>
            )}

            <div className="pt-2">
              <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100 flex items-center gap-2.5 shadow-2xs max-w-md lg:max-w-none">
                <Award className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-xs text-slate-800 font-semibold">
                  Rajasthan's Highest Selection Ratio in NEET &amp; JEE
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* 5. Bottom Copyright & Legal Strip */}
        <div className="pt-8 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-700 font-medium">
          <div>
            © {new Date().getFullYear()} <strong>PCP Sikar (Prince Career Pioneer)</strong>. A constituent unit of <strong>Prince Eduhub</strong>. All rights reserved.
          </div>
          
          <div className="flex items-center gap-4 flex-wrap">
            <a href="/terms" className="hover:text-[#280063] transition-colors">Terms of Service</a>
            <span className="text-purple-200">•</span>
            <a href="/privacy" className="hover:text-[#280063] transition-colors">Privacy Policy</a>
            <span className="text-purple-200">•</span>
            <a href="/sitemap.xml" className="hover:text-[#280063] transition-colors">Sitemap</a>
            <span className="text-purple-200">•</span>
            <span className="text-[#280063] font-semibold">Sikar • Jaipur</span>
          </div>
        </div>

      </div>

      {/* 6. Static 3D Balloon "PRINCE" Brand Wordmark */}
      <div className="relative w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-0 overflow-hidden">
        <ElasticMesh
          text="PRINCE"
          material="balloon"
          color="#280063"
          accentColor="#280063"
          inflate={1}
          shadow={0.5}
        />
      </div>

    </footer>
  );
}
